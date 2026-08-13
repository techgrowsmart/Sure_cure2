// TODO: Replace prototype user registration with production authentication.

import type { UserRole } from "@/types";

const USERS_KEY = "surecure_prototype_users";
const ACTIVE_USER_KEY = "surecure_active_registration";

export interface PrototypeUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  passwordDigest: string;
  role?: UserRole;
  emailVerified: boolean;
  phoneVerified: boolean;
  onboardingStep: string;
  onboardingCompleted: boolean;
  registrationCompleted: boolean;
  createdAt: string;
}

export type CreatePrototypeUserInput = Pick<PrototypeUser, "fullName" | "email" | "phone"> & { password: string };

function canUseStorage() {
  return typeof window !== "undefined";
}

// A one-way test digest avoids storing the prototype password as plaintext.
// It is not a production password hashing algorithm.
export function digestPrototypePassword(password: string) {
  let hash = 2166136261;
  for (let index = 0; index < password.length; index += 1) {
    hash ^= password.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return `prototype-${(hash >>> 0).toString(16)}`;
}

export function getPrototypeUsers(): PrototypeUser[] {
  if (!canUseStorage()) return [];
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) ?? "[]");
    return Array.isArray(users) ? users : [];
  } catch {
    return [];
  }
}

function saveUsers(users: PrototypeUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function findPrototypeUser(identifier: string) {
  const normalized = identifier.trim().toLowerCase();
  const phone = normalized.replace(/\D/g, "").slice(-10);
  return getPrototypeUsers().find((user) => user.email.toLowerCase() === normalized || user.phone === phone);
}

export function prototypeEmailExists(email: string) {
  return getPrototypeUsers().some((user) => user.email.toLowerCase() === email.trim().toLowerCase());
}

export function prototypePhoneExists(phone: string) {
  const normalized = phone.replace(/\D/g, "").slice(-10);
  return getPrototypeUsers().some((user) => user.phone === normalized);
}

export function createPrototypeUser(input: CreatePrototypeUserInput) {
  const user: PrototypeUser = {
    id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    fullName: input.fullName.trim(),
    email: input.email.trim().toLowerCase(),
    phone: input.phone.replace(/\D/g, "").slice(-10),
    passwordDigest: digestPrototypePassword(input.password),
    emailVerified: false,
    phoneVerified: false,
    onboardingStep: "role",
    onboardingCompleted: false,
    registrationCompleted: false,
    createdAt: new Date().toISOString(),
  };
  saveUsers([...getPrototypeUsers(), user]);
  localStorage.setItem(ACTIVE_USER_KEY, user.id);
  return user;
}

export function getActivePrototypeUser() {
  if (!canUseStorage()) return undefined;
  const id = localStorage.getItem(ACTIVE_USER_KEY);
  return getPrototypeUsers().find((user) => user.id === id);
}

export function setActivePrototypeUser(id: string) {
  localStorage.setItem(ACTIVE_USER_KEY, id);
}

export function updateActivePrototypeUser(updates: Partial<PrototypeUser>) {
  const active = getActivePrototypeUser();
  if (!active) return undefined;
  const updated = { ...active, ...updates };
  saveUsers(getPrototypeUsers().map((user) => user.id === active.id ? updated : user));
  return updated;
}

export function validatePrototypeCredentials(identifier: string, password: string) {
  const user = findPrototypeUser(identifier);
  return user?.passwordDigest === digestPrototypePassword(password) ? user : undefined;
}

export function getRegistrationResumePath(user: PrototypeUser) {
  if (!user.role || user.onboardingStep === "role") return "/register/role";
  if (!user.phoneVerified || !user.emailVerified || user.onboardingStep === "verify") return `/register/verify?role=${user.role}`;
  if (user.registrationCompleted) return `/${user.role}/dashboard`;
  if (user.role === "patient") return `/patient/onboarding/${user.onboardingStep || "basic-details"}`;
  return `/${user.role}/onboarding`;
}
