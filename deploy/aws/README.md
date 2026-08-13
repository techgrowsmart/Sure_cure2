# AWS deployment path

1. Build the root Dockerfile once and push an immutable tag to ECR.
2. Run it on ECS/Fargate or EC2 behind an ALB; send logs to stdout/stderr and CloudWatch.
3. Supply PostgreSQL through RDS, Redis through ElastiCache, uploads through S3, and email through SES SMTP or another SMTP provider.
4. Prefer ECS task/EC2 IAM roles for S3 instead of long-lived access keys (`OBJECT_STORAGE_USE_IAM_ROLE=true`).
5. Keep secrets in Secrets Manager or SSM Parameter Store and inject them at runtime.
6. Run `npm run db:migrate:deploy` against RDS before shifting traffic. Never run the development seed in production.
7. Configure ALB health checks on `/api/health` and deployment readiness checks on `/api/ready`.
8. Enable RDS automated backups and S3 versioning where the data-retention policy permits it.

AWS is optional. The app image does not depend on ECS-specific APIs.
