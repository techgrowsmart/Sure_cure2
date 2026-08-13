# SureCure production handoff

## Architecture and single-source rule

This repository is the only SureCure application. Development, staging, and production build the same `src/` and `public/` trees. Production capability lives in root configuration, `deploy/`, and `scripts/`; there is no production source fork.

SureCure is a Next.js 16.3.0 App Router application using React 19.2.8. The production image uses Next.js standalone output and a non-root Node user. External services are supplied at runtime.

## Runtime and package manager

- Package manager: npm, locked by `package-lock.json`.
- Tested Node: 20.20.1. `package.json` permits Node `>=20.20.1 <23`.
- Intended runtime services: PostgreSQL, Redis, S3-compatible object storage, and SMTP.
- Optional integrations: Google Maps/Places, Razorpay, and observability.

## Production configuration checklist

The container/deployment envelope and core persistence adapters are ready for developer handoff. Before public production traffic, configure and validate:

1. Configure the implemented PostgreSQL/Prisma repositories and run committed migrations.
2. Configure server-managed session and CSRF secrets; sessions persist in PostgreSQL.
3. Configure the implemented S3-compatible object-storage adapter and apply appropriate bucket access, encryption, retention, and backup policies.
4. Configure Redis and verify `/api/ready`; production rate-limit/cache policies can be tightened independently.
5. Configure SMTP and the production OTP delivery/verification policy before enabling public self-registration.
6. Configure Maps and Razorpay only when those integrations are enabled.
7. Keep every development/demo flag disabled in production and never run `db:seed` there.

`PRODUCTION_RUNTIME_READY` remains an explicit operator acknowledgement. Set it to `true` only after the deployment-specific services above are configured and reviewed.

## Environment and secrets

Use `.env.example` as documentation and store actual values outside Git. `NEXT_PUBLIC_*` values are browser-readable and frozen at image build time; never use that prefix for credentials.

Required by the production preflight:

- `NODE_ENV=production`, `APP_ENV=production`, and an HTTPS `APP_URL`
- `DATABASE_URL`, `REDIS_URL`
- `SESSION_SECRET`, `CSRF_SECRET`, `SURECURE_SESSION_HMAC_SECRET` (32+ random characters)
- object-storage bucket/region and either IAM-role mode or access credentials
- `SMTP_HOST`, `SMTP_FROM`
- all prototype/mock flags set to `false`
- `PRODUCTION_RUNTIME_READY=true` only after the blocker review

Razorpay secrets stay server-only. `RAZORPAY_KEY_SECRET` and `RAZORPAY_WEBHOOK_SECRET` must never use `NEXT_PUBLIC_`. The repository currently uses the key ID server-side; expose a browser key only if the completed Checkout implementation requires it.

## Build and start

```bash
npm ci
npm run typecheck
npm run lint
npm run build
npm run production:check
npm run start:production
```

If Turbopack cannot create its CSS worker in a restricted environment, use `npm run build:webpack`. Direct `npm run start` remains the standard Next.js server; production operators should use `start:production`, which runs preflight before standalone startup.

## Database and migrations

Target PostgreSQL through `DATABASE_URL`; do not hardcode hosts or credentials. Prisma is the canonical ORM. Apply committed production migrations with `npm run db:migrate:deploy`; deployment must stop if this command fails.

For development/staging only, `npm run db:seed` creates the deterministic 600-user synthetic ecosystem and `npm run test:seed` verifies its counts and relational invariants. `npm run db:reset:development` is destructive and intended only for a disposable local database. Seed and reset both refuse production, and production startup never invokes either command.

Back up before migrations. Enable automated backups and point-in-time recovery for managed PostgreSQL; for self-hosted PostgreSQL configure encrypted scheduled `pg_dump`/snapshots and restoration tests.

## Redis and shared state

Use `REDIS_URL` for a shared Redis service. Once integrated, production must fail closed if Redis is required for sessions, OTP, rate limiting, replay prevention, or locks. Never fall back silently to process memory.

## Object storage

Use the `OBJECT_STORAGE_*` contract for S3, MinIO, or another compatible provider. AWS may use IAM roles. Profile media, Thought media, verification documents, and records must not use container disk. Private documents require authorized/signed access. Enable bucket versioning/backups where policy permits.

## SMTP, Maps, and Razorpay

- SMTP can point to SES SMTP, Hostinger, or another provider.
- Browser and server Maps keys are separate and must be restricted by origin/API/IP policy.
- Keep `PAYMENTS_ENABLED=false` until Razorpay test-mode order, signature, webhook, idempotency, and reconciliation tests pass.

## Docker

```bash
docker build -t surecure:VERSION .
docker run --rm -p 3000:3000 --env-file /secure/path/surecure.env surecure:VERSION
```

The image runs as UID 1001, binds `0.0.0.0`, logs to stdout/stderr, and checks `/api/health`. It has no upload volume because container storage is ephemeral.

`compose.production.yml` supplies PostgreSQL, Redis, and MinIO for production-like verification. It intentionally defaults `PRODUCTION_RUNTIME_READY=false`.

## AWS and generic VPS

- AWS: ECR + ECS/Fargate or EC2 + ALB, RDS, ElastiCache, S3, and SES are direct mappings. See `deploy/aws/README.md`.
- VPS/Hostinger: Docker, external or composed services, Nginx, domain, and HTTPS. See `deploy/vps/README.md`.
- Render, Railway, DigitalOcean, Hetzner, and similar hosts use the same image/environment contract.

## Health, readiness, and proxying

- `GET /api/health`: liveness, HTTP 200, no secrets.
- `GET /api/ready`: configuration/readiness; HTTP 503 while production adapters are incomplete.
- Terminate TLS at the external proxy and forward host/proto/client headers.
- Next.js streaming needs proxy buffering disabled; the Nginx example does this.

## Logging and security

Use stdout/stderr with CloudWatch, `docker logs`, or `journalctl`. Never log passwords, OTPs, cookies, tokens, payment secrets, private documents, or medical content. Store secrets in a platform secret manager. Production auth must use secure HTTP-only same-site cookies and enforce RBAC/ownership server-side.

Before release, run secret/dependency scans, authorization and webhook tests, rate-limit and restore tests, and complete cross-role browser tests.

## Backups, versioning, and rollback

Tag images immutably with `APP_VERSION`/`GIT_SHA`. Back up before migrations, deploy, smoke-test, then shift traffic. Application rollback redeploys the previous image. Database rollback is separate and migration-specific; an image rollback does not reverse schema or data changes.

## First-deployment checklist

- [ ] Production auth/session/RBAC replaces localStorage auth.
- [ ] PostgreSQL repositories and committed migrations replace filesystem/memory stores.
- [ ] Redis-backed security/shared state is implemented.
- [ ] S3-compatible public/private media is implemented.
- [ ] SMTP/OTP is implemented and tested.
- [ ] Demo registration, quick login, OTP inspector, and runtime mock data are absent.
- [ ] Razorpay is disabled or passes security/reconciliation tests.
- [ ] Secrets live outside Git.
- [ ] Database and object-storage backup/restore are tested.
- [ ] Preflight, build, liveness, readiness, and role/profile smoke tests pass.
- [ ] HTTPS proxy, upload limits, timeouts, and logging are configured.
- [ ] `PRODUCTION_RUNTIME_READY=true` is approved only after all prior checks.
