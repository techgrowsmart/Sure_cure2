# SureCure deployment

SureCure has one application tree: the repository root. `deploy/` contains examples and guidance only; it contains no application source.

The portable contract is the root `Dockerfile`, runtime environment variables, and external PostgreSQL, Redis, S3-compatible storage, and SMTP services. See [PRODUCTION_HANDOFF.md](../PRODUCTION_HANDOFF.md) before deployment.

- `nginx/surecure.conf.example`: generic reverse proxy example.
- `aws/README.md`: AWS service mapping.
- `vps/README.md`: Docker host/VPS procedure.
- `compose.production.yml`: production-like local/VPS service topology.
