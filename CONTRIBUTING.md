# Contributing to Speech Therapy Tracker (Web)

Thank you for contributing to the Speech Therapy Tracker open-source pair.

## Repositories

| Repo | Role |
|------|------|
| [speech-therapy-tracker-web](https://github.com/Luckee-Core/speech-therapy-tracker-web) | Next.js dashboard, tube feed, exercises, ice cubes, and `/docs` |
| [speech-therapy-tracker-express-server](https://github.com/Luckee-Core/speech-therapy-tracker-express-server) | Express API (no database) |
| [speech-therapy-tracker-storage-express-server](https://github.com/Luckee-Core/speech-therapy-tracker-storage-express-server) | Owns Postgres `speech_therapy_tracker` |

Changes that touch API contracts should be coordinated across both repos. See the [wire contract](https://github.com/Luckee-Core/speech-therapy-tracker-express-server/blob/main/docs/oss/wire-contract.md) in the Express repo.

## Before you code

1. Read [.cursor/architecture/README.md](./.cursor/architecture/README.md).
2. Read [.cursor/rules/AGENTS.md](./.cursor/rules/AGENTS.md).
3. Follow existing patterns in `src/packages/`, `src/store/`, `src/model/`, and `src/api/`.

## Development setup

1. Start the storage server (`npm run db:apply-migrations` on a fresh `speech_therapy_tracker`), then the Express API on `127.0.0.1:3011` in direct mode (see the README quick start).
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_API_URL=http://127.0.0.1:3011`.
3. `npm install` then `npm run dev` (web listens on port `3010`).

## Pull requests

- Keep PRs focused; one feature or fix per PR when possible.
- Run `npm run build` and `npm run lint` before opening a PR.
- Update README or `/docs` when behavior, env vars, or setup steps change.
- Do not commit secrets or `.env` files.

## Questions

Open a GitHub issue for bugs or feature discussion.
