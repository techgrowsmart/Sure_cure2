import "server-only";
import type { SpotlightOwnerIdentity } from "./domain";
import { MANAGE_SPOTLIGHT } from "./permissions";
import { getSessionUser } from "@/modules/auth/server";

const roleMap = { PATIENT: "patient", DOCTOR: "doctor", VETERINARIAN: "doctor", MEDICAL_REPRESENTATIVE: "medical-representative", VENDOR_ADMIN: "vendor", AMBULANCE_USER: "ambulance", FACILITY_STAFF: "vendor", OTHER_PROFESSIONAL: "doctor" } as const;
export async function getWorkspaceIdentity(): Promise<SpotlightOwnerIdentity | null> { const value = await getSessionUser(); if (!value) return null; const { user } = value; const role = roleMap[user.role]; const entityIds = [user.professional?.id, ...user.memberships.map((membership) => membership.organizationId)].filter((item): item is string => Boolean(item)); const permissions = role === "patient" ? [] : [MANAGE_SPOTLIGHT, ...(user.role === "DOCTOR" ? ["thought.publish"] : [])]; return { userId: user.id, role, entityIds, permissions, displayName: user.displayName, email: user.email, contact: user.phone ?? undefined }; }
export async function requireSpotlightIdentity() { const identity = await getWorkspaceIdentity(); if (!identity) throw new Error("UNAUTHENTICATED"); return identity; }
