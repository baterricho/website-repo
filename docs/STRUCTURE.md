# Project Structure and Purpose

This document explains how the repository is structured, why it is organized this way, and how the pieces work together.

## Overview

The repo is split into two workspaces:

- `client/`: the frontend UI (React + Vite).
- `server/`: the backend API (Express + Prisma).

The root `package.json` uses npm workspaces to keep the client and server dependencies isolated while still allowing a single repo and a single `npm run dev` command.

## Why This Structure

- **Clear separation of concerns**: UI code stays in `client/`, API and database logic stays in `server/`.
- **Independent builds**: each workspace can build, dev, and deploy separately.
- **Shared tooling**: one repo, one lockfile, and consistent dependency management.

## Folder Map

- `client/`
  - `src/`: React app source.
  - `index.html`: Vite entry point.
  - `vite.config.js`: Vite config.
- `server/`
  - `src/index.js`: Express API entry point and routes.
  - `src/db.js`: Prisma client initialization.
  - `src/supabaseClient.js`: Supabase admin client helper (server-side).
  - `prisma/schema.prisma`: Data model and enums.
  - `.env`: runtime config (DB connection, Supabase keys).
- `storage/`
  - local filesystem storage for generated PDFs (certificates, notices, banns, altar copies).

## Frontend (client/)

The frontend is a single-page React app driven by hash-based routing in `client/src/App.jsx`.

- `#login`, `#dashboard`, `#registry`, `#baptism`, `#marriage`, `#marriage_details`, `#forms`
- All pages are components in `App.jsx` to keep the prototype layout in one place.
- The sidebar navigation is shared and now includes a Logout action that routes back to `#login`.

Purpose:
- Provide a fast, visual prototype of the parish registry workflow.
- Keep UI/UX experiments in the client without touching backend logic.

## Backend (server/)

The backend is an Express API that manages:

- Baptism reservations and records.
- Marriage applications and records.
- Mass intentions and summaries.
- Funeral records and remembrance entries.
- PDF generation and file serving.

Purpose:
- Centralize data validation and persistence.
- Offer API endpoints the UI can consume.

## Database (Prisma + Postgres)

The Prisma schema defines the domain models (person, baptism, marriage, intentions, etc.).

Purpose:
- Enforce consistent relations and constraints.
- Keep business data in a structured SQL database.

## Supabase Integration

Supabase provides a hosted Postgres database and optional auth/storage features.

Current setup:
- `server/.env` holds the Postgres connection string and Supabase service role key.
- `client/.env` holds the public Supabase URL and anon key.
- `server/src/supabaseClient.js` and `client/src/lib/supabaseClient.js` are thin client helpers.

Purpose:
- Use Supabase as a managed Postgres backend.
- Optionally enable Supabase features later (auth, storage, realtime).

## How Data Flows

1. The UI calls Express endpoints (e.g. `/api/baptism/slots`).
2. The server validates input with Zod.
3. Prisma writes/reads from Postgres (Supabase or local).
4. The server returns JSON responses to the UI.

## Local Development

- `npm run dev` (root) runs both client and server in parallel.
- Prisma uses `DATABASE_URL` from `server/.env`.
- Supabase local requires Docker Desktop if you choose to run it locally.

## Notes

- This structure is optimized for a prototype but can scale into production.
- You can move components out of `App.jsx` later into separate files without changing the routing approach.
