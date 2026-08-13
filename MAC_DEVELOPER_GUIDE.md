# SureCure Mac developer and production handoff

This is the practical handoff for a developer using macOS. SureCure has one application source and uses PostgreSQL, Redis, and S3-compatible object storage. Local development uses Docker Desktop and MinIO; production uses the same code with managed or self-hosted services.

## 1. Install prerequisites on macOS

Install Docker Desktop from <https://www.docker.com/products/docker-desktop/> and start it once. Docker Desktop supports both Apple Silicon and Intel Macs.

Install Homebrew if it is not already installed:

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Install Git and `nvm`:

```bash
brew install git nvm
mkdir -p ~/.nvm
```

Add the lines printed by `brew info nvm` to the developer's shell file (`~/.zshrc` on a normal modern Mac), then open a new Terminal. From the repository directory:

```bash
nvm install
nvm use
node --version
npm --version
docker --version
docker compose version
```

The expected Node version is recorded in `.nvmrc`. Do not install PostgreSQL, Redis, or MinIO directly with Homebrew; the included Compose stack supplies them consistently.

## 2. First local start

```bash
git clone <repository-url>
cd surecure
nvm install
nvm use
npm ci
cp .env.example .env.local
docker compose up -d
npm run db:migrate:deploy
npm run db:seed
npm run dev
```

Open <http://localhost:3000/login>.

`docker compose up -d` starts SureCure PostgreSQL, Redis, and MinIO. `db:migrate:deploy` applies the committed schema. `db:seed` creates the deterministic 600-user development ecosystem. Production never runs this seed.

The safe convenience command is:

```bash
npm run setup:development
npm run dev
```

It does not reset existing data.

## 3. Demo logins

All seeded accounts use this development-only password:

```text
SureCureDemo!2026
```

| Workspace | Email |
|---|---|
| Patient | `patient.001@surecure.local` |
| Doctor | `doctor.001@surecure.local` |
| Vendor / facility admin | `vendor.001@surecure.local` |
| Ambulance provider | `ambulance.001@surecure.local` |
| Medical representative | `medrep.001@surecure.local` |
| Veterinarian | `vet.001@surecure.local` |

These credentials must never be copied to production. See [DEMO_ACCOUNTS.md](DEMO_ACCOUNTS.md) for test routes and connected scenarios.

## 4. Demo profiles and data

The seed recreates all profile categories from PostgreSQL: Doctors, Hospitals/Clinics, Labs/Diagnostics, Blood Banks, Pharmacies, Veterinarians/Vet Clinics, Pet Care, Ambulance providers, and Medical Representatives. Directory cards link to the shared canonical profile route `/providers/<canonical-id-or-slug>`.

After seeding, verify profile and relationship integrity with:

```bash
npm run test:seed
npm test
```

If a profile appears stale after a code update, restart `npm run dev` and perform a hard refresh with `Command + Shift + R` in the browser. Do not reseed merely to refresh frontend code.

## 5. Daily Mac workflow

```bash
cd surecure
nvm use
docker compose up -d
npm run dev
```

Stop the application with `Control + C`. Stop infrastructure without deleting data:

```bash
docker compose stop
```

Start it later with `docker compose up -d`. Do not use `docker compose down -v` unless intentionally deleting the local database and uploaded media.

## 6. Tests before handing over a change

```bash
npm run typecheck
npm run lint
npm test
npm run test:seed
npx playwright install chromium
npm run test:e2e
npm run build
```

Playwright's browser download is required only once per machine/version.

## 7. Production build and deployment

Production uses the same `src/`; there is no production application copy. Configure production secrets outside Git, then run:

```bash
docker build -t surecure:<version> .
docker run --rm -p 3000:3000 --env-file /secure/path/surecure.production.env surecure:<version>
```

Production requires externally configured PostgreSQL, Redis, S3-compatible object storage, SMTP, and strong authentication secrets. Maps and Razorpay are configured when those features are enabled. Run committed migrations before starting the new application version:

```bash
npm run db:migrate:deploy
```

Never run `npm run db:seed` or `npm run db:reset:development` in production; both are protected and must refuse production configuration.

Health endpoints:

- Liveness: `/api/health`
- Essential-service readiness: `/api/ready`

Deployment-specific environment variables, backups, rollback, AWS, and VPS instructions are in [PRODUCTION_HANDOFF.md](PRODUCTION_HANDOFF.md) and [deploy/README.md](deploy/README.md).

## 8. Apple Silicon notes

- The included PostgreSQL, Redis, and MinIO images are multi-platform and work through Docker Desktop.
- Do not add `platform: linux/amd64` unless a future dependency genuinely requires emulation; native ARM64 is faster.
- Keep Docker Desktop allocated enough memory for Next.js plus the three services (6 GB or more is comfortable).
- If port `3000`, `5433`, `6380`, `9002`, or `9003` is occupied, stop the conflicting local application rather than editing several undocumented URLs.

