import type { PrototypeSession, UserRole } from "@/types";
let currentSession: PrototypeSession | null = null;
const notifySessionChanged = () => { if (typeof window !== "undefined") window.dispatchEvent(new Event("surecure:session-changed")); };
export function cacheSession(session: PrototypeSession | null) { currentSession = session; }
export function setSession(session: PrototypeSession) { cacheSession(session); notifySessionChanged(); }
export function getSession() { return currentSession; }
export async function login(identifier: string, password: string): Promise<PrototypeSession | null> { const response = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ identifier, password }) }); if (!response.ok) return null; const session = ((await response.json()) as { session: PrototypeSession }).session; cacheSession(session); notifySessionChanged(); return session; }
export async function logout() { await fetch("/api/auth/logout", { method: "POST" }); cacheSession(null); notifySessionChanged(); }
export async function logoutAll() { await fetch("/api/auth/logout-all", { method: "POST" }); cacheSession(null); notifySessionChanged(); }
export async function loginAsRole(role: UserRole) { const identifiers: Record<UserRole, string> = { patient: "patient.001@surecure.local", doctor: "doctor.001@surecure.local", vendor: "vendor.001@surecure.local", ambulance: "ambulance.001@surecure.local", "medical-representative": "medrep.001@surecure.local" }; const session = await login(identifiers[role], "SureCureDemo!2026"); if (!session) throw new Error("DEVELOPMENT_LOGIN_FAILED"); return session; }
export function isAuthenticated() { return Boolean(currentSession?.authenticated); }
export function getCurrentRole() { return currentSession?.role ?? null; }
export function getDashboardPath(role: UserRole) { return ({ patient: "/patient/dashboard", doctor: "/doctor/dashboard", vendor: "/vendor/dashboard", ambulance: "/ambulance/dashboard", "medical-representative": "/medical-representative/dashboard" } as const)[role]; }
