# SureCure developer handoff quickstart

For the MacBook-specific setup, demo credentials, daily workflow, and production overview, start with [MAC_DEVELOPER_GUIDE.md](MAC_DEVELOPER_GUIDE.md).

## Prerequisites

- Git
- Node.js 20.20.1 (see `.nvmrc`)
- npm 11 or a compatible npm version
- Docker Engine/Desktop with Docker Compose v2

## Local start

```bash
git clone <repository-url>
cd surecure
npm ci
cp .env.example .env.local
docker compose up -d
npm run db:migrate:deploy
npm run db:seed
npm run dev
```

Open <http://localhost:3000>. Default Compose starts only PostgreSQL, Redis, and MinIO; the `web` service is behind the optional `app` profile so it does not conflict with `npm run dev`.

The equivalent non-destructive convenience setup is:

```bash
npm run setup:development
npm run dev
```

It creates `.env.local` only when missing, starts infrastructure, applies committed migrations, and applies the deterministic idempotent development seed. It never resets the database.

## Demo accounts

See [DEMO_ACCOUNTS.md](DEMO_ACCOUNTS.md). The documented credentials exist only in development/staging seed data.

## Tests

```bash
npm run typecheck
npm run lint
npm test
npm run test:seed
npm run build
```

For browser smoke tests, start the infrastructure and install the Playwright browser once:

```bash
npx playwright install chromium
npm run test:e2e
```

## Production

Read [PRODUCTION_HANDOFF.md](PRODUCTION_HANDOFF.md). Production uses the same application source with external PostgreSQL, Redis, S3-compatible storage, SMTP, Maps, Razorpay, and runtime secrets.
