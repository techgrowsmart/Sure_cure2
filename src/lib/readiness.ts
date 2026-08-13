import "server-only";
import net from "node:net";
import tls from "node:tls";
import { prisma } from "@/lib/db/prisma";
import { getSafeRuntimeStatus } from "@/lib/env";
import { checkObjectStorage } from "@/lib/media/object-storage";

function redisCommand(parts: string[]) {
  return `*${parts.length}\r\n${parts.map((part) => `$${Buffer.byteLength(part)}\r\n${part}\r\n`).join("")}`;
}

async function checkRedis(rawUrl: string) {
  const target = new URL(rawUrl);
  await new Promise<void>((resolve, reject) => {
    const options = { host: target.hostname, port: Number(target.port || 6379), servername: target.hostname };
    const socket = target.protocol === "rediss:" ? tls.connect(options) : net.connect(options);
    const timer = setTimeout(() => socket.destroy(new Error("timeout")), 1500);
    let response = "";
    socket.once("error", reject);
    socket.on("data", (chunk) => {
      response += chunk.toString();
      if (response.includes("+PONG")) { clearTimeout(timer); socket.end(); resolve(); }
      else if (response.includes("-ERR")) { clearTimeout(timer); socket.destroy(); reject(new Error("redis-error")); }
    });
    socket.once("connect", () => {
      if (target.password) socket.write(redisCommand(["AUTH", decodeURIComponent(target.password)]));
      socket.write(redisCommand(["PING"]));
    });
  });
}

export async function getRuntimeReadiness() {
  const configuration = getSafeRuntimeStatus();
  const unavailable = [...configuration.issues];
  try { await prisma.$queryRaw`SELECT 1`; } catch { unavailable.push("database"); }
  const redisUrl = process.env.REDIS_URL?.trim();
  if (redisUrl) { try { await checkRedis(redisUrl); } catch { unavailable.push("redis"); } }
  else if (process.env.APP_ENV === "production") unavailable.push("redis");
  if (process.env.OBJECT_STORAGE_BUCKET) { try { await checkObjectStorage(); } catch { unavailable.push("object-storage"); } }
  return { ready: unavailable.length === 0, issues: [...new Set(unavailable)] };
}
