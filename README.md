# SureCure

New developers should start with [DEVELOPER_HANDOFF_QUICKSTART.md](DEVELOPER_HANDOFF_QUICKSTART.md). Developers using a MacBook should use [MAC_DEVELOPER_GUIDE.md](MAC_DEVELOPER_GUIDE.md).

SureCure is a multi-role healthcare marketplace and workspace built with Next.js. This repository contains one application source tree shared by development, staging, and production.

## Development

The package manager is npm (`package-lock.json`). Use Node 20.20.1 or another version allowed by `package.json`.

```bash
npm ci
npm run dev
```

Open <http://localhost:3000>.

### Development data

To set up the database schema:

```bash
npm run db:migrate:deploy
```

`npm run db:reset:development` resets an explicitly disposable development database and reapplies committed migrations. This command refuses production.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Production and Docker

Read [PRODUCTION_HANDOFF.md](./PRODUCTION_HANDOFF.md) before attempting deployment. It documents external services, secrets, prototype blockers, backups, migrations, AWS, and VPS deployment.

```bash
npm run production:check
docker build -t surecure:VERSION .
docker run --rm -p 3000:3000 --env-file /secure/path/surecure.env surecure:VERSION
```

- Liveness: `GET /api/health`
- Readiness: `GET /api/ready`
- Generic deployment examples: [`deploy/`](./deploy/README.md)
- Production-like services: `compose.production.yml`

Prisma/PostgreSQL migrations use `npm run db:migrate:deploy`. Core Doctors and Thoughts discovery/social/publishing repositories now read PostgreSQL. Remaining local prototype stores outside those migrated domains, Redis integration, object-storage uploads, SMTP/OTP, and production auth remain explicit release blockers.
