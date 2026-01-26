# VSPROTO Parish System

Prototype parish registry system with a React/Vite frontend and an Express/Prisma backend.

## What this is

This repository is a two-workspace project:

- `client/`: React UI (Vite)
- `server/`: Express API + Prisma ORM

It models parish workflows (baptism, marriage, registry, mass intentions) with PDF generation and file storage.

## Quick Start

From the repo root:

```bash
npm install
npm run dev
```

- Client runs on Vite's default port.
- Server runs on `http://localhost:3001`.

## Environment Setup

### Server (`server/.env`)

```
PORT=3001
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@HOST:5432/postgres
SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
SUPABASE_SERVICE_ROLE_KEY=YOUR-SERVICE-ROLE-KEY
```

### Client (`client/.env`)

```
VITE_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR-ANON-PUBLIC-KEY
```

> Note: The Supabase keys are required only if you plan to use Supabase features directly from client or server.

## Prisma + Database

The schema lives in `server/prisma/schema.prisma`.

Common commands (from `server/`):

```bash
npx prisma generate
npx prisma migrate dev --name init
npx prisma migrate deploy
```

## Supabase (optional)

If you’re using Supabase as your Postgres host, set `DATABASE_URL` in `server/.env` to the Supabase connection string.

Local Supabase requires Docker Desktop on Windows:

```bash
npx supabase init
npx supabase start
```

## Scripts

From the repo root:

- `npm run dev` — runs client + server in parallel
- `npm run build` — builds both workspaces
- `npm run lint` — runs lint (placeholder for now)

## Structure Details

See `docs/STRUCTURE.md` for a detailed explanation of the code structure and purpose.
