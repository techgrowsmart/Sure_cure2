import { copyFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";

if (process.env.APP_ENV === "production" || process.env.NODE_ENV === "production") {
  console.error("REFUSED: setup:development cannot run in production."); process.exit(1);
}
if (!existsSync(".env.local")) { copyFileSync(".env.example", ".env.local"); console.log("Created .env.local from .env.example"); }
const run = (command, args, extra = {}) => { const result = spawnSync(command, args, { stdio: "inherit", env: { ...process.env, ...extra } }); if (result.status !== 0) process.exit(result.status ?? 1); };
run("docker", ["compose", "up", "-d"]);
const databaseUrl = process.env.DATABASE_URL || "postgresql://surecure:surecure-development-only@127.0.0.1:5433/surecure?schema=public";
for (let attempt = 1; attempt <= 30; attempt += 1) { const check = spawnSync("docker", ["compose", "exec", "-T", "postgres", "pg_isready", "-U", "surecure", "-d", "surecure"], { stdio: attempt === 30 ? "inherit" : "ignore" }); if (check.status === 0) break; if (attempt === 30) process.exit(1); await new Promise(resolve => setTimeout(resolve, 1000)); }
run("npm", ["run", "db:migrate:deploy"], { DATABASE_URL: databaseUrl, APP_ENV: "development", NODE_ENV: "development" });
run("npm", ["run", "db:seed"], { DATABASE_URL: databaseUrl, APP_ENV: "development", NODE_ENV: "development" });
console.log("SureCure development setup is ready. Run: npm run dev");
