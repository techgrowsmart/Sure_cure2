import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const check = spawnSync(process.execPath, [resolve("scripts/production-check.mjs")], { stdio: "inherit", env: process.env });
if (check.status !== 0) process.exit(check.status ?? 1);

process.env.NODE_ENV = "production";
process.env.HOSTNAME ||= "0.0.0.0";
const standaloneServer = resolve("server.js");
const localStandaloneServer = resolve(".next/standalone/server.js");
const server = existsSync(standaloneServer) ? standaloneServer : localStandaloneServer;
if (!existsSync(server)) {
  console.error("Production build not found. Run npm run build first.");
  process.exit(1);
}
await import(pathToFileURL(server).href);
