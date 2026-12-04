# Speech Therapy Tracker Web

Local Next.js UI for peg-tube consumption, speech exercises, and ice-cube counts. Talks only to the local Express API. **MIT** licensed.

| App | Port |
|-----|------|
| Storage (owns Postgres) | `127.0.0.1:3080` |
| Express | `127.0.0.1:3011` |
| Web | `127.0.0.1:3010` |

Companion API: [speech-therapy-tracker-express-server](https://github.com/Luckee-Core/speech-therapy-tracker-express-server). Storage (owns Postgres `speech_therapy_tracker`): [speech-therapy-tracker-storage-express-server](https://github.com/Luckee-Core/speech-therapy-tracker-storage-express-server).

- License: [LICENSE](./LICENSE)
- Security: [SECURITY.md](./SECURITY.md)
- Contributing: [CONTRIBUTING.md](./CONTRIBUTING.md)
- Docs (in app): `/docs` after `npm run dev`
- Wire contract: [express docs/oss/wire-contract.md](https://github.com/Luckee-Core/speech-therapy-tracker-express-server/blob/main/docs/oss/wire-contract.md)

## Quick start

```bash
git clone https://github.com/Luckee-Core/speech-therapy-tracker-web.git
git clone https://github.com/Luckee-Core/speech-therapy-tracker-express-server.git
git clone https://github.com/Luckee-Core/speech-therapy-tracker-storage-express-server.git

# terminal 1 — storage (owns Postgres speech_therapy_tracker)
cd speech-therapy-tracker-storage-express-server
createdb speech_therapy_tracker
cp .env.example .env   # DATABASE_URL, STORAGE_DISPATCHER_SECRET=<any long random string>
npm install && npm run db:apply-migrations && npm run dev

# terminal 2 — API (no database)
cd speech-therapy-tracker-express-server
cp .env.example .env   # CANONICAL_DATA_ACCESS_MODE=direct, STORAGE_URL=http://127.0.0.1:3080, STORAGE_SECRET=<same secret>
npm install && npm run dev

# terminal 3 — UI
cd speech-therapy-tracker-web
npm install
cp .env.example .env.local   # NEXT_PUBLIC_API_URL=http://127.0.0.1:3011
npm run dev
```

Open http://127.0.0.1:3010 for the marketing landing. Dashboard: `/dashboard`. Docs: `/docs`.

## Screens

1. **Landing** (`/`) — marketing
2. **Dashboard** (`/dashboard`) — tube feed and today's exercises
3. **Tube feed** (`/tube-feed`) — formulas and pump snapshots
4. **Speech therapy** (`/speech-therapy`) — homework catalog and photo import
5. **Exercise detail** (`/speech-therapy-exercise-detail-page`) — one exercise
6. **Ice cubes** (`/speech-therapy-consumption`) — daily ice-cube counts

## Postgres

The storage server owns the **`speech_therapy_tracker`** database; the Express API has no database and calls storage. This is a **separate database from My Health's `my_health`** — never point them at the same one. My Health reads today's exercises and tube feed read-only through the API's GET routes.

## Stack

Next.js + Redux Toolkit + Tailwind. Sidebar + breadcrumbs via `AppLayout`. Photo import needs `ANTHROPIC_API_KEY` on Express only.
