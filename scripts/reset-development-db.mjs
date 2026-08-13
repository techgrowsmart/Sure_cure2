import { spawnSync } from "node:child_process";

const environment = (process.env.APP_ENV ?? process.env.NODE_ENV ?? "development").toLowerCase();
if (environment === "production") {
  console.error("REFUSED: development database reset cannot run in production.");
  process.exit(1);
}
if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is required.");
  process.exit(1);
}

for (const args of [["prisma", "migrate", "reset", "--force"], ["prisma", "db", "seed"]]) {
  const result = spawnSync("npx", args, { stdio: "inherit", env: process.env });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
