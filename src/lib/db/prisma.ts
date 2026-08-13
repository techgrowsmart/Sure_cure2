import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as unknown as { surecurePrisma?: PrismaClient };

function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is required for database-backed SureCure repositories.");
  return new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
}

function getClient() {
  if (!globalForPrisma.surecurePrisma) globalForPrisma.surecurePrisma = createPrismaClient();
  return globalForPrisma.surecurePrisma;
}

// Keep build-time module evaluation independent from runtime secrets while still
// failing on the first database operation when DATABASE_URL is absent.
export const prisma = new Proxy({} as PrismaClient, {
  get(_target, property) {
    const client = getClient();
    const value = Reflect.get(client, property);
    return typeof value === "function" ? value.bind(client) : value;
  },
});
