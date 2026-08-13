import "server-only";
import { createHash, randomBytes, randomUUID, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { prisma } from "@/lib/db/prisma";
import type { UserRole } from "@/generated/prisma/enums";

export const SESSION_COOKIE = "sc_session";
const SESSION_DAYS = 14;
const hash = (value: string) => createHash("sha256").update(value).digest("hex");
const roleMap = { PATIENT: "patient", DOCTOR: "doctor", VETERINARIAN: "doctor", MEDICAL_REPRESENTATIVE: "medical-representative", VENDOR_ADMIN: "vendor", AMBULANCE_USER: "ambulance", FACILITY_STAFF: "vendor", OTHER_PROFESSIONAL: "doctor" } as const;

export function hashPassword(password: string, salt = randomBytes(16).toString("hex")) { return `scrypt$v1$${salt}$${scryptSync(password, salt, 64).toString("hex")}`; }
export function verifyPassword(password: string, encoded: string) {
  const parts = encoded.split("$");
  if (parts[0] !== "scrypt") return false;
  const salt = parts.length === 4 ? parts[2] : parts[1] === "seed-v1" ? "surecure-development-seed" : parts[1];
  const expected = parts.length === 4 ? parts[3] : parts[2];
  if (!salt || !expected) return false;
  const actual = scryptSync(password, salt, 64).toString("hex");
  return actual.length === expected.length && timingSafeEqual(Buffer.from(actual), Buffer.from(expected));
}
export async function createSession(userId: string, request?: Request) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 86_400_000);
  await prisma.session.create({ data: { id: `session-${randomUUID()}`, userId, tokenHash: hash(token), expiresAt, userAgent: request?.headers.get("user-agent")?.slice(0, 500), ipHash: request?.headers.get("x-forwarded-for") ? hash(request.headers.get("x-forwarded-for")!.split(",")[0].trim()) : null } });
  (await cookies()).set(SESSION_COOKIE, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", expires: expiresAt });
  return expiresAt;
}
export async function getSessionUser() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const session = await prisma.session.findUnique({ where: { tokenHash: hash(token) }, include: { user: { include: { professional: true, memberships: { include: { organization: true } } } } } });
  if (!session || session.expiresAt <= new Date() || session.user.status !== "ACTIVE") { if (session) await prisma.session.delete({ where: { id: session.id } }); return null; }
  if (Date.now() - session.lastSeenAt.getTime() > 300_000) await prisma.session.update({ where: { id: session.id }, data: { lastSeenAt: new Date() } });
  return { session, user: session.user };
}
export async function requireSessionUser() { const value = await getSessionUser(); if (!value) throw new Error("UNAUTHENTICATED"); return value; }
export async function revokeCurrentSession() { const token = (await cookies()).get(SESSION_COOKIE)?.value; if (token) await prisma.session.deleteMany({ where: { tokenHash: hash(token) } }); (await cookies()).delete(SESSION_COOKIE); }
export async function revokeAllSessions(userId: string) { await prisma.session.deleteMany({ where: { userId } }); (await cookies()).delete(SESSION_COOKIE); }
export function publicSession(user: { id: string; role: UserRole; displayName: string; email: string; avatarUrl: string | null }) { return { authenticated: true as const, userId: user.id, role: roleMap[user.role], name: user.displayName, email: user.email, image: user.avatarUrl ?? undefined }; }
