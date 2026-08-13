# Generic VPS / Hostinger deployment

1. Install Docker Engine and Docker Compose on a supported Linux host.
2. Clone this repository; do not copy `src/` into another deployment directory.
3. Create an untracked production environment file using `.env.example` and a secrets manager/password generator.
4. Configure the production auth secrets, PostgreSQL, Redis, and S3-compatible object storage described in `PRODUCTION_HANDOFF.md`.
5. Run `npm run production:check`, then the committed database deployment migration command when one exists.
6. Build an immutable image: `docker build -t surecure:VERSION .`.
7. Start the image with runtime secrets or use `docker compose -f compose.production.yml up -d` for a self-hosted topology.
8. Put Nginx/Caddy/your host proxy in front of port 3000, attach the domain, and enable HTTPS.
9. Verify `/api/health`, `/api/ready`, logs, login, and role/profile smoke flows.
10. Configure PostgreSQL backups and object-storage versioning/snapshots.

Never expose PostgreSQL, Redis, or MinIO admin ports publicly.
