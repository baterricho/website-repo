-- Schema generated from prisma/schema.prisma

DO $$ BEGIN
  CREATE TYPE "ProfileStatus" AS ENUM ('PROSPECT','NEOPHYTE','FAITHFUL','DECEASED','VOID');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE "BaptismReservationStatus" AS ENUM ('PENDING_PRE_JORDAN','RESERVED','SEALED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE "ParentRole" AS ENUM ('FATHER','MOTHER','GUARDIAN');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE "RelationType" AS ENUM ('PARENT','CHILD','SPOUSE','SIBLING','OTHER');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE "IntentionType" AS ENUM ('THANKSGIVING','SOUL','HEALING');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE "NoticeStatus" AS ENUM ('PENDING','SENT','ARCHIVED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE TABLE IF NOT EXISTS "Person" (
  id text PRIMARY KEY,
  "firstName" text NOT NULL,
  "lastName" text NOT NULL,
  "fullName" text NOT NULL,
  "birthDate" timestamp(3),
  gender text,
  status "ProfileStatus" NOT NULL DEFAULT 'PROSPECT',
  "isLightProfile" boolean NOT NULL DEFAULT false,
  "notificationsEnabled" boolean NOT NULL DEFAULT true,
  "createdAt" timestamp(3) NOT NULL DEFAULT now(),
  "updatedAt" timestamp(3) NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "BaptismSlot" (
  id text PRIMARY KEY,
  "slotStart" timestamp(3) NOT NULL,
  capacity integer NOT NULL DEFAULT 10,
  "priestName" text,
  "createdAt" timestamp(3) NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "BaptismReservation" (
  id text PRIMARY KEY,
  "slotId" text NOT NULL,
  "childName" text NOT NULL,
  status "BaptismReservationStatus" NOT NULL DEFAULT 'PENDING_PRE_JORDAN',
  "attendedPreJordan" boolean NOT NULL DEFAULT false,
  "createdAt" timestamp(3) NOT NULL DEFAULT now(),
  CONSTRAINT "BaptismReservation_slotId_fkey"
    FOREIGN KEY ("slotId") REFERENCES "BaptismSlot"(id)
);

CREATE TABLE IF NOT EXISTS "BaptismRecord" (
  id text PRIMARY KEY,
  "reservationId" text NOT NULL UNIQUE,
  "childId" text NOT NULL,
  "bookNumber" integer NOT NULL,
  "pageNumber" integer NOT NULL,
  "lineNumber" integer NOT NULL,
  "certificatePath" text,
  "sealedAt" timestamp(3) NOT NULL DEFAULT now(),
  CONSTRAINT "BaptismRecord_reservationId_fkey"
    FOREIGN KEY ("reservationId") REFERENCES "BaptismReservation"(id),
  CONSTRAINT "BaptismRecord_childId_fkey"
    FOREIGN KEY ("childId") REFERENCES "Person"(id)
);

CREATE TABLE IF NOT EXISTS "BaptismParent" (
  id text PRIMARY KEY,
  "baptismId" text NOT NULL,
  "personId" text NOT NULL,
  role "ParentRole" NOT NULL,
  CONSTRAINT "BaptismParent_baptismId_fkey"
    FOREIGN KEY ("baptismId") REFERENCES "BaptismRecord"(id),
  CONSTRAINT "BaptismParent_personId_fkey"
    FOREIGN KEY ("personId") REFERENCES "Person"(id)
);

CREATE TABLE IF NOT EXISTS "BaptismGodparent" (
  id text PRIMARY KEY,
  "baptismId" text NOT NULL,
  "personId" text NOT NULL,
  CONSTRAINT "BaptismGodparent_baptismId_fkey"
    FOREIGN KEY ("baptismId") REFERENCES "BaptismRecord"(id),
  CONSTRAINT "BaptismGodparent_personId_fkey"
    FOREIGN KEY ("personId") REFERENCES "Person"(id)
);

CREATE TABLE IF NOT EXISTS "MarriageApplication" (
  id text PRIMARY KEY,
  "groomId" text NOT NULL,
  "brideId" text NOT NULL,
  "groomBaptizedHere" boolean NOT NULL DEFAULT true,
  "brideBaptizedHere" boolean NOT NULL DEFAULT true,
  "groomExternalCertRef" text,
  "brideExternalCertRef" text,
  "groomExternalParish" text,
  "brideExternalParish" text,
  "groomParishEmail" text,
  "brideParishEmail" text,
  "bannsPostedAt" timestamp(3),
  "bannsEligibleAt" timestamp(3),
  "bannsPdfPath" text,
  "dispensationRef" text,
  status text NOT NULL DEFAULT 'OPEN',
  "createdAt" timestamp(3) NOT NULL DEFAULT now(),
  "updatedAt" timestamp(3) NOT NULL DEFAULT now(),
  CONSTRAINT "MarriageApplication_groomId_fkey"
    FOREIGN KEY ("groomId") REFERENCES "Person"(id),
  CONSTRAINT "MarriageApplication_brideId_fkey"
    FOREIGN KEY ("brideId") REFERENCES "Person"(id)
);

CREATE TABLE IF NOT EXISTS "MarriageRecord" (
  id text PRIMARY KEY,
  "applicationId" text NOT NULL UNIQUE,
  "witnessOne" text NOT NULL,
  "witnessTwo" text NOT NULL,
  "officiantName" text NOT NULL,
  "sealedAt" timestamp(3) NOT NULL DEFAULT now(),
  "noticeRequired" boolean NOT NULL DEFAULT false,
  CONSTRAINT "MarriageRecord_applicationId_fkey"
    FOREIGN KEY ("applicationId") REFERENCES "MarriageApplication"(id)
);

CREATE TABLE IF NOT EXISTS "AdnotationNotice" (
  id text PRIMARY KEY,
  "marriageId" text NOT NULL,
  "parishName" text NOT NULL,
  "parishEmail" text,
  "noticePath" text,
  status "NoticeStatus" NOT NULL DEFAULT 'PENDING',
  "createdAt" timestamp(3) NOT NULL DEFAULT now(),
  CONSTRAINT "AdnotationNotice_marriageId_fkey"
    FOREIGN KEY ("marriageId") REFERENCES "MarriageRecord"(id)
);

CREATE TABLE IF NOT EXISTS "FamilyLink" (
  id text PRIMARY KEY,
  "fromPersonId" text NOT NULL,
  "toPersonId" text NOT NULL,
  "relationType" "RelationType" NOT NULL,
  CONSTRAINT "FamilyLink_fromPersonId_fkey"
    FOREIGN KEY ("fromPersonId") REFERENCES "Person"(id),
  CONSTRAINT "FamilyLink_toPersonId_fkey"
    FOREIGN KEY ("toPersonId") REFERENCES "Person"(id)
);

CREATE TABLE IF NOT EXISTS "MassIntention" (
  id text PRIMARY KEY,
  name text NOT NULL,
  type "IntentionType" NOT NULL,
  "scheduledAt" timestamp(3) NOT NULL,
  "stipendAmount" double precision NOT NULL DEFAULT 0,
  "createdAt" timestamp(3) NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "FuneralRecord" (
  id text PRIMARY KEY,
  "personId" text NOT NULL,
  "deathCertificateRef" text,
  "anointingReceived" boolean NOT NULL DEFAULT false,
  "burialDate" timestamp(3),
  "createdAt" timestamp(3) NOT NULL DEFAULT now(),
  CONSTRAINT "FuneralRecord_personId_fkey"
    FOREIGN KEY ("personId") REFERENCES "Person"(id)
);

CREATE TABLE IF NOT EXISTS "RemembranceEntry" (
  id text PRIMARY KEY,
  "personId" text NOT NULL,
  "eventType" text NOT NULL,
  "eventDate" timestamp(3) NOT NULL,
  CONSTRAINT "RemembranceEntry_personId_fkey"
    FOREIGN KEY ("personId") REFERENCES "Person"(id)
);

CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS trigger AS $$
BEGIN
  NEW."updatedAt" = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS person_set_updated_at ON "Person";
CREATE TRIGGER person_set_updated_at
BEFORE UPDATE ON "Person"
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS marriage_application_set_updated_at ON "MarriageApplication";
CREATE TRIGGER marriage_application_set_updated_at
BEFORE UPDATE ON "MarriageApplication"
FOR EACH ROW EXECUTE FUNCTION set_updated_at();
