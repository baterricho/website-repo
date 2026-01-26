import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';
import { z } from 'zod';
import { prisma } from './db.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '2mb' }));

const PORT = process.env.PORT || 3001;
const STORAGE_ROOT = path.resolve(process.cwd(), 'storage');
const STORAGE_DIRS = {
  certificates: path.join(STORAGE_ROOT, 'certificates'),
  notices: path.join(STORAGE_ROOT, 'notices'),
  banns: path.join(STORAGE_ROOT, 'banns'),
  altar: path.join(STORAGE_ROOT, 'altar')
};

for (const dir of Object.values(STORAGE_DIRS)) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

const DEFAULT_BAPTISM_SLOT_HOURS = [9, 10, 11];
const DATE_ONLY_REGEX = /^\d{4}-\d{2}-\d{2}$/;

const asyncHandler = (handler) => (req, res, next) => {
  Promise.resolve(handler(req, res, next)).catch(next);
};

const normalizeName = (value) => value.trim().replace(/\s+/g, ' ');

const parseDateOnly = (value) => {
  if (!value || !DATE_ONLY_REGEX.test(value)) return null;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return Number.isNaN(date.getTime()) ? null : date;
};

const requireDateQuery = (req, res) => {
  const dateValue = req.query.date?.toString();
  if (!dateValue) {
    res.status(400).json({ error: 'date is required (YYYY-MM-DD)' });
    return null;
  }
  const parsed = parseDateOnly(dateValue);
  if (!parsed) {
    res.status(400).json({ error: 'date must be YYYY-MM-DD' });
    return null;
  }
  return parsed;
};

const dayBounds = (date) => {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const end = new Date(date);
  end.setHours(23, 59, 59, 999);
  return { start, end };
};

const addDays = (date, days) => {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
};

const nextAllSouls = () => {
  const now = new Date();
  const year = now.getMonth() > 10 || (now.getMonth() === 10 && now.getDate() > 1)
    ? now.getFullYear() + 1
    : now.getFullYear();
  return new Date(year, 10, 1);
};

const createPdf = (filePath, title, lines) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 50 });
    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);
    doc.fontSize(20).text(title, { align: 'center' });
    doc.moveDown();
    lines.forEach((line) => {
      doc.fontSize(12).text(line);
    });
    doc.end();
    stream.on('finish', () => resolve(filePath));
    stream.on('error', reject);
  });
};

const findOrCreatePerson = async ({ firstName, lastName, isLightProfile, status }) => {
  const fullName = normalizeName(`${firstName} ${lastName}`);
  const existing = await prisma.person.findFirst({
    where: {
      fullName: { equals: fullName, mode: 'insensitive' }
    }
  });
  if (existing) return existing;
  return prisma.person.create({
    data: {
      firstName,
      lastName,
      fullName,
      isLightProfile: Boolean(isLightProfile),
      status: status || 'PROSPECT'
    }
  });
};

const ensureBaptismSlots = async (date) => {
  const { start, end } = dayBounds(date);
  const existing = await prisma.baptismSlot.findMany({
    where: { slotStart: { gte: start, lte: end } }
  });
  if (existing.length) return existing;
  const slots = DEFAULT_BAPTISM_SLOT_HOURS.map((hour) => {
    const slotStart = new Date(date);
    slotStart.setHours(hour, 0, 0, 0);
    return { slotStart, capacity: 10 };
  });
  await prisma.baptismSlot.createMany({ data: slots });
  return prisma.baptismSlot.findMany({
    where: { slotStart: { gte: start, lte: end } },
    orderBy: { slotStart: 'asc' }
  });
};

app.get('/api/health', asyncHandler(async (_req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() });
}));

app.get('/api/profiles/search', asyncHandler(async (req, res) => {
  const name = req.query.name?.toString() || '';
  if (!name.trim()) {
    return res.json([]);
  }
  const results = await prisma.person.findMany({
    where: {
      fullName: { contains: name.trim(), mode: 'insensitive' },
      status: { not: 'VOID' }
    },
    orderBy: { fullName: 'asc' },
    take: 20
  });
  res.json(results);
}));

app.get('/api/baptism/slots', asyncHandler(async (req, res) => {
  const day = requireDateQuery(req, res);
  if (!day) return;
  const slots = await ensureBaptismSlots(day);
  const withCounts = await Promise.all(
    slots.map(async (slot) => {
      const reserved = await prisma.baptismReservation.count({
        where: { slotId: slot.id }
      });
      return { ...slot, reserved };
    })
  );
  res.json(withCounts);
}));

app.post('/api/baptism/slots/reserve', asyncHandler(async (req, res) => {
  const schema = z.object({
    slotId: z.string(),
    childName: z.string().min(2)
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid payload' });
  }
  const { slotId, childName } = parsed.data;
  const slot = await prisma.baptismSlot.findUnique({ where: { id: slotId } });
  if (!slot) {
    return res.status(404).json({ error: 'Slot not found' });
  }
  const reserved = await prisma.baptismReservation.count({ where: { slotId } });
  if (reserved >= slot.capacity) {
    return res.status(409).json({ error: 'Slot is full' });
  }
  const reservation = await prisma.baptismReservation.create({
    data: {
      slotId,
      childName: normalizeName(childName),
      status: 'PENDING_PRE_JORDAN'
    }
  });
  res.json(reservation);
}));

app.post('/api/baptism/prejordan/attend', asyncHandler(async (req, res) => {
  const schema = z.object({ reservationId: z.string() });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid payload' });
  }
  const reservation = await prisma.baptismReservation.update({
    where: { id: parsed.data.reservationId },
    data: { attendedPreJordan: true, status: 'RESERVED' }
  });
  res.json(reservation);
}));

app.get('/api/baptism/form/:id', asyncHandler(async (req, res) => {
  const reservation = await prisma.baptismReservation.findUnique({
    where: { id: req.params.id },
    include: { slot: true }
  });
  if (!reservation) {
    return res.status(404).json({ error: 'Reservation not found' });
  }
  if (!reservation.attendedPreJordan) {
    return res.status(403).json({ error: 'Pre-Jordan not attended' });
  }
  res.json(reservation);
}));

app.post('/api/baptism/record/seal', asyncHandler(async (req, res) => {
  const schema = z.object({
    reservationId: z.string(),
    child: z.object({
      firstName: z.string().min(1),
      lastName: z.string().min(1)
    }),
    parents: z.array(z.object({
      firstName: z.string().min(1),
      lastName: z.string().min(1),
      role: z.enum(['FATHER', 'MOTHER', 'GUARDIAN'])
    })).min(1),
    godparents: z.array(z.object({
      firstName: z.string().min(1),
      lastName: z.string().min(1)
    })).min(1)
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid payload' });
  }
  const { reservationId, child, parents, godparents } = parsed.data;
  const reservation = await prisma.baptismReservation.findUnique({ where: { id: reservationId } });
  if (!reservation) {
    return res.status(404).json({ error: 'Reservation not found' });
  }
  if (!reservation.attendedPreJordan) {
    return res.status(403).json({ error: 'Pre-Jordan not attended' });
  }

  const childPerson = await findOrCreatePerson({
    firstName: normalizeName(child.firstName),
    lastName: normalizeName(child.lastName),
    status: 'NEOPHYTE'
  });

  const totalRecords = await prisma.baptismRecord.count();
  const sequence = totalRecords + 1;
  const bookNumber = 1;
  const pageNumber = Math.ceil(sequence / 50);
  const lineNumber = ((sequence - 1) % 50) + 1;

  const record = await prisma.baptismRecord.create({
    data: {
      reservationId,
      childId: childPerson.id,
      bookNumber,
      pageNumber,
      lineNumber,
      parents: {
        create: await Promise.all(parents.map(async (parent) => {
          const person = await findOrCreatePerson({
            firstName: normalizeName(parent.firstName),
            lastName: normalizeName(parent.lastName)
          });
          return { personId: person.id, role: parent.role };
        }))
      },
      godparents: {
        create: await Promise.all(godparents.map(async (gp) => {
          const person = await findOrCreatePerson({
            firstName: normalizeName(gp.firstName),
            lastName: normalizeName(gp.lastName),
            isLightProfile: true
          });
          return { personId: person.id };
        }))
      }
    },
    include: { child: true }
  });

  await prisma.baptismReservation.update({
    where: { id: reservationId },
    data: { status: 'SEALED' }
  });

  const certPath = path.join(STORAGE_DIRS.certificates, `baptism_${record.id}.pdf`);
  await createPdf(certPath, 'Certificate of Baptism', [
    `Child: ${record.child.fullName}`,
    `Book/Page/Line: ${record.bookNumber}/${record.pageNumber}/${record.lineNumber}`,
    `Date Issued: ${new Date().toLocaleDateString()}`
  ]);

  const updated = await prisma.baptismRecord.update({
    where: { id: record.id },
    data: { certificatePath: certPath }
  });

  res.json({ record: updated, certificatePath: certPath });
}));

app.post('/api/marriage/application', asyncHandler(async (req, res) => {
  const schema = z.object({
    groom: z.object({
      id: z.string().optional(),
      firstName: z.string().min(1),
      lastName: z.string().min(1),
      baptizedHere: z.boolean(),
      externalCertRef: z.string().optional(),
      externalParish: z.string().optional(),
      parishEmail: z.string().email().optional()
    }),
    bride: z.object({
      id: z.string().optional(),
      firstName: z.string().min(1),
      lastName: z.string().min(1),
      baptizedHere: z.boolean(),
      externalCertRef: z.string().optional(),
      externalParish: z.string().optional(),
      parishEmail: z.string().email().optional()
    })
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid payload' });
  }

  const groom = parsed.data.groom.id
    ? await prisma.person.findUnique({ where: { id: parsed.data.groom.id } })
    : await findOrCreatePerson({
      firstName: normalizeName(parsed.data.groom.firstName),
      lastName: normalizeName(parsed.data.groom.lastName),
      status: 'FAITHFUL'
    });

  const bride = parsed.data.bride.id
    ? await prisma.person.findUnique({ where: { id: parsed.data.bride.id } })
    : await findOrCreatePerson({
      firstName: normalizeName(parsed.data.bride.firstName),
      lastName: normalizeName(parsed.data.bride.lastName),
      status: 'FAITHFUL'
    });

  if (!groom || !bride) {
    return res.status(404).json({ error: 'Bride or groom not found' });
  }

  const application = await prisma.marriageApplication.create({
    data: {
      groomId: groom.id,
      brideId: bride.id,
      groomBaptizedHere: parsed.data.groom.baptizedHere,
      brideBaptizedHere: parsed.data.bride.baptizedHere,
      groomExternalCertRef: parsed.data.groom.externalCertRef,
      brideExternalCertRef: parsed.data.bride.externalCertRef,
      groomExternalParish: parsed.data.groom.externalParish,
      brideExternalParish: parsed.data.bride.externalParish,
      groomParishEmail: parsed.data.groom.parishEmail,
      brideParishEmail: parsed.data.bride.parishEmail
    }
  });

  res.json(application);
}));

app.post('/api/marriage/impediment-check', asyncHandler(async (req, res) => {
  const schema = z.object({ groomId: z.string(), brideId: z.string() });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid payload' });
  }
  const { groomId, brideId } = parsed.data;
  const groom = await prisma.person.findUnique({ where: { id: groomId } });
  const bride = await prisma.person.findUnique({ where: { id: brideId } });
  if (!groom || !bride) {
    return res.status(404).json({ error: 'Bride or groom not found' });
  }
  const reasons = [];
  if (groom.lastName.toLowerCase() === bride.lastName.toLowerCase()) {
    reasons.push('Same last name');
  }
  const related = await prisma.familyLink.findFirst({
    where: {
      OR: [
        { fromPersonId: groomId, toPersonId: brideId },
        { fromPersonId: brideId, toPersonId: groomId }
      ]
    }
  });
  if (related) {
    reasons.push('Family tree linkage detected');
  }
  res.json({ warning: reasons.length > 0, reasons });
}));

app.post('/api/marriage/banns', asyncHandler(async (req, res) => {
  const schema = z.object({ applicationId: z.string() });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid payload' });
  }
  const application = await prisma.marriageApplication.findUnique({
    where: { id: parsed.data.applicationId },
    include: { groom: true, bride: true }
  });
  if (!application) {
    return res.status(404).json({ error: 'Application not found' });
  }
  const bannsPostedAt = new Date();
  const bannsEligibleAt = addDays(bannsPostedAt, 21);
  const bannsPath = path.join(STORAGE_DIRS.banns, `banns_${application.id}.pdf`);
  await createPdf(bannsPath, 'Marriage Banns', [
    `Groom: ${application.groom.fullName}`,
    `Bride: ${application.bride.fullName}`,
    `Posted: ${bannsPostedAt.toDateString()}`,
    `Eligible to Record: ${bannsEligibleAt.toDateString()}`
  ]);

  const updated = await prisma.marriageApplication.update({
    where: { id: application.id },
    data: { bannsPostedAt, bannsEligibleAt, bannsPdfPath: bannsPath }
  });
  res.json(updated);
}));

app.post('/api/marriage/record/seal', asyncHandler(async (req, res) => {
  const schema = z.object({
    applicationId: z.string(),
    witnessOne: z.string().min(1),
    witnessTwo: z.string().min(1),
    officiantName: z.string().min(1),
    dispensationGranted: z.boolean().optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid payload' });
  }
  const application = await prisma.marriageApplication.findUnique({
    where: { id: parsed.data.applicationId },
    include: { groom: true, bride: true }
  });
  if (!application) {
    return res.status(404).json({ error: 'Application not found' });
  }
  if (!parsed.data.dispensationGranted && application.bannsEligibleAt && application.bannsEligibleAt > new Date()) {
    return res.status(403).json({ error: 'Banns period not yet complete' });
  }

  const record = await prisma.marriageRecord.create({
    data: {
      applicationId: application.id,
      witnessOne: normalizeName(parsed.data.witnessOne),
      witnessTwo: normalizeName(parsed.data.witnessTwo),
      officiantName: normalizeName(parsed.data.officiantName),
      noticeRequired: !application.groomBaptizedHere || !application.brideBaptizedHere
    }
  });

  const notices = [];
  if (!application.groomBaptizedHere) {
    const parishName = application.groomExternalParish || 'Unknown Parish (Groom)';
    const noticePath = path.join(STORAGE_DIRS.notices, `notice_${record.id}_groom.pdf`);
    await createPdf(noticePath, 'Notice of Marriage', [
      `Groom: ${application.groom.fullName}`,
      `Bride: ${application.bride.fullName}`,
      `Parish of Baptism: ${parishName}`,
      `Date: ${new Date().toDateString()}`
    ]);
    notices.push({
      parishName,
      parishEmail: application.groomParishEmail,
      noticePath
    });
  }
  if (!application.brideBaptizedHere) {
    const parishName = application.brideExternalParish || 'Unknown Parish (Bride)';
    const noticePath = path.join(STORAGE_DIRS.notices, `notice_${record.id}_bride.pdf`);
    await createPdf(noticePath, 'Notice of Marriage', [
      `Groom: ${application.groom.fullName}`,
      `Bride: ${application.bride.fullName}`,
      `Parish of Baptism: ${parishName}`,
      `Date: ${new Date().toDateString()}`
    ]);
    notices.push({
      parishName,
      parishEmail: application.brideParishEmail,
      noticePath
    });
  }

  if (notices.length) {
    await prisma.adnotationNotice.createMany({
      data: notices.map((notice) => ({
        marriageId: record.id,
        parishName: notice.parishName,
        parishEmail: notice.parishEmail,
        noticePath: notice.noticePath
      }))
    });
  }

  res.json({ record, notices });
}));

app.post('/api/intentions', asyncHandler(async (req, res) => {
  const schema = z.object({
    name: z.string().min(1),
    type: z.enum(['THANKSGIVING', 'SOUL', 'HEALING']),
    scheduledAt: z.string(),
    stipendAmount: z.number().min(0).optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid payload' });
  }
  const intention = await prisma.massIntention.create({
    data: {
      name: normalizeName(parsed.data.name),
      type: parsed.data.type,
      scheduledAt: new Date(parsed.data.scheduledAt),
      stipendAmount: parsed.data.stipendAmount || 0
    }
  });
  res.json(intention);
}));

app.get('/api/intentions', asyncHandler(async (req, res) => {
  const day = requireDateQuery(req, res);
  if (!day) return;
  const { start, end } = dayBounds(day);
  const intentions = await prisma.massIntention.findMany({
    where: { scheduledAt: { gte: start, lte: end } },
    orderBy: { scheduledAt: 'asc' }
  });
  res.json(intentions);
}));

app.get('/api/intentions/summary', asyncHandler(async (req, res) => {
  const day = requireDateQuery(req, res);
  if (!day) return;
  const { start, end } = dayBounds(day);
  const intentions = await prisma.massIntention.findMany({
    where: { scheduledAt: { gte: start, lte: end } }
  });
  const order = ['THANKSGIVING', 'HEALING', 'SOUL'];
  const grouped = order.map((type) => {
    const matches = intentions.filter((item) => item.type === type);
    const map = new Map();
    matches.forEach((item) => {
      map.set(item.name, (map.get(item.name) || 0) + 1);
    });
    return {
      type,
      entries: Array.from(map.entries()).map(([name, count]) => ({ name, count }))
    };
  });
  res.json(grouped);
}));

app.get('/api/intentions/stipend', asyncHandler(async (req, res) => {
  const day = requireDateQuery(req, res);
  if (!day) return;
  const { start, end } = dayBounds(day);
  const intentions = await prisma.massIntention.findMany({
    where: { scheduledAt: { gte: start, lte: end } }
  });
  const total = intentions.reduce((sum, item) => sum + (item.stipendAmount || 0), 0);
  res.json({ total });
}));

app.get('/api/intentions/altar-print', asyncHandler(async (req, res) => {
  const dateValue = req.query.date?.toString();
  const day = requireDateQuery(req, res);
  if (!day) return;
  const { start, end } = dayBounds(day);
  const intentions = await prisma.massIntention.findMany({
    where: { scheduledAt: { gte: start, lte: end } }
  });
  const order = ['THANKSGIVING', 'HEALING', 'SOUL'];
  const lines = [];
  order.forEach((type) => {
    const matches = intentions.filter((item) => item.type === type);
    if (!matches.length) return;
    lines.push(type === 'SOUL' ? 'Souls' : type.charAt(0) + type.slice(1).toLowerCase());
    const map = new Map();
    matches.forEach((item) => {
      map.set(item.name, (map.get(item.name) || 0) + 1);
    });
    map.forEach((count, name) => {
      lines.push(`- ${name} (x${count})`);
    });
    lines.push('');
  });
  const altarPath = path.join(STORAGE_DIRS.altar, `altar_${dateValue}.pdf`);
  await createPdf(altarPath, `Altar Copy - ${dateValue}`, lines.filter(Boolean));
  res.json({ altarPath });
}));

app.post('/api/funeral/record', asyncHandler(async (req, res) => {
  const schema = z.object({
    personId: z.string(),
    deathCertificateRef: z.string().optional(),
    anointingReceived: z.boolean(),
    burialDate: z.string().optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid payload' });
  }
  const person = await prisma.person.findUnique({ where: { id: parsed.data.personId } });
  if (!person) {
    return res.status(404).json({ error: 'Person not found' });
  }
  const funeral = await prisma.funeralRecord.create({
    data: {
      personId: person.id,
      deathCertificateRef: parsed.data.deathCertificateRef,
      anointingReceived: parsed.data.anointingReceived,
      burialDate: parsed.data.burialDate ? new Date(parsed.data.burialDate) : null
    }
  });
  await prisma.person.update({
    where: { id: person.id },
    data: { status: 'DECEASED', notificationsEnabled: false }
  });
  await prisma.remembranceEntry.create({
    data: {
      personId: person.id,
      eventType: 'ALL_SOULS',
      eventDate: nextAllSouls()
    }
  });
  res.json(funeral);
}));

app.get('/api/files/:category/:filename', (req, res) => {
  const { category, filename } = req.params;
  const baseDir = STORAGE_DIRS[category];
  if (!baseDir) {
    return res.status(404).json({ error: 'Category not found' });
  }
  const safeName = path.basename(filename);
  if (safeName !== filename) {
    return res.status(400).json({ error: 'Invalid filename' });
  }
  const filePath = path.resolve(baseDir, safeName);
  if (!filePath.startsWith(`${baseDir}${path.sep}`)) {
    return res.status(400).json({ error: 'Invalid filename' });
  }
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'File not found' });
  }
  res.sendFile(filePath);
});

app.use((err, _req, res, _next) => {
  console.error(err);
  if (res.headersSent) return;
  const status = err.statusCode || err.status || 500;
  const message = status >= 500 ? 'Internal server error' : err.message || 'Request failed';
  res.status(status).json({ error: message });
});

app.listen(PORT, () => {
  console.log(`VSPROTO server running on http://localhost:${PORT}`);
});
