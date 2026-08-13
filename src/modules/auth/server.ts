import "server-only";
import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "sc_session";
const SESSION_DAYS = 14;

type UserRole = "PATIENT" | "DOCTOR" | "VETERINARIAN" | "MEDICAL_REPRESENTATIVE" | "VENDOR_ADMIN" | "AMBULANCE_USER" | "FACILITY_STAFF" | "OTHER_PROFESSIONAL";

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

// Mock session storage using cookies only (no database)
export async function createSession(userId: string, request?: Request) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 86_400_000);
  (await cookies()).set(SESSION_COOKIE, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", expires: expiresAt });
  return expiresAt;
}

export async function getSessionUser() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  
  // Check for prototype user info in cookie
  const userInfoCookie = (await cookies()).get("sc_user_info")?.value;
  if (userInfoCookie) {
    try {
      const userInfo = JSON.parse(userInfoCookie);
      return { 
        session: { id: "mock-session", userId: userInfo.id, expiresAt: new Date(Date.now() + SESSION_DAYS * 86_400_000) }, 
        user: { 
          id: userInfo.id, 
          role: userInfo.role as UserRole, 
          displayName: userInfo.fullName, 
          email: userInfo.email, 
          avatarUrl: null, 
          status: "ACTIVE", 
          professional: null, 
          memberships: [] 
        } 
      };
    } catch {
      // If parsing fails, fall through to demo user
    }
  }
  
  // Fallback to demo user
  return { session: { id: "mock-session", userId: "demo-user", expiresAt: new Date(Date.now() + SESSION_DAYS * 86_400_000) }, user: { id: "demo-user", role: "PATIENT" as UserRole, displayName: "Demo User", email: "demo@example.com", avatarUrl: null, status: "ACTIVE", professional: null, memberships: [] } };
}

export async function requireSessionUser() { const value = await getSessionUser(); if (!value) throw new Error("UNAUTHENTICATED"); return value; }
export async function revokeCurrentSession() { 
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
  cookieStore.delete("sc_user_info");
}
export async function revokeAllSessions(userId: string) { 
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
  cookieStore.delete("sc_user_info");
}
export function publicSession(user: { id: string; role: UserRole; displayName: string; email: string; avatarUrl: string | null }) { return { authenticated: true as const, userId: user.id, role: roleMap[user.role], name: user.displayName, email: user.email, image: user.avatarUrl ?? undefined }; }
