import "server-only";
import { prisma } from "@/lib/db/prisma";
import type { AmbulanceCrew, AmbulanceVehicle, CrewAssignment, Organization } from "@/generated/prisma/client";
import type { CrewRecord, VehicleRecord } from "./store";

type VehicleRow = AmbulanceVehicle & { organization: Organization; assignments: (CrewAssignment & { crew: AmbulanceCrew })[] };

function vehicleType(type: AmbulanceVehicle["type"]): VehicleRecord["type"] {
  if (type === "ICU_AMBULANCE") return "icu";
  if (type === "PATIENT_TRANSPORT") return "patient-transport";
  return type.toLowerCase() as VehicleRecord["type"];
}

export function vehicleView(row: VehicleRow): VehicleRecord {
  const active = row.assignments.filter((assignment) => assignment.active);
  const operationalStatus = row.status === "AVAILABLE" ? "available" : row.status === "ASSIGNED" ? "assigned" : row.status.toLowerCase() as VehicleRecord["operationalStatus"];
  return { id: row.id, vehicleId: row.registrationNumber, type: vehicleType(row.type), driver: active.find((item) => item.crew.role === "DRIVER")?.crew.name ?? "Unassigned", crew: active.map((item) => item.crew.name).join(", "), location: row.organization.city, availability: operationalStatus === "maintenance" ? "maintenance" : operationalStatus === "available" ? "available" : "on-trip", currentAssignment: undefined, providerOrganizationId: row.organizationId, internalCallSign: row.registrationNumber, operationalStatus, verificationStatus: row.organization.verified ? "verified" : "pending", currentCrewIds: active.map((item) => item.crewId), createdAt: active[0]?.shiftStart.toISOString() ?? new Date(0).toISOString(), updatedAt: active[0]?.shiftEnd.toISOString() ?? new Date(0).toISOString() };
}

export async function managedAmbulanceOrganization(userId: string) {
  return prisma.organization.findFirst({ where: { type: "AMBULANCE_PROVIDER", memberships: { some: { userId } } } });
}

export async function listPrismaVehicles(organizationId: string) {
  return (await prisma.ambulanceVehicle.findMany({ where: { organizationId }, include: { organization: true, assignments: { where: { active: true }, include: { crew: true } } }, orderBy: { registrationNumber: "asc" } })).map(vehicleView);
}

export async function listPrismaCrew(organizationId: string): Promise<CrewRecord[]> {
  const rows = await prisma.ambulanceCrew.findMany({ where: { assignments: { some: { vehicle: { organizationId } } } }, include: { assignments: { where: { active: true, vehicle: { organizationId } }, include: { vehicle: true } } }, orderBy: { name: "asc" } });
  return rows.map((row) => { const assignment = row.assignments[0]; return { id: row.id, name: row.name, role: row.role.toLowerCase() as CrewRecord["role"], phone: row.userId ?? "", certification: row.certification, providerOrganizationId: organizationId, verificationStatus: "verified", employmentStatus: "active", availabilityStatus: assignment ? "on-duty" : "off-duty", currentVehicleId: assignment?.vehicleId, assignedVehicle: assignment?.vehicle.registrationNumber ?? "Unassigned", shift: assignment ? `${assignment.shiftStart.toISOString()} – ${assignment.shiftEnd.toISOString()}` : "Off duty", createdAt: assignment?.shiftStart.toISOString() ?? new Date(0).toISOString(), updatedAt: assignment?.shiftEnd.toISOString() ?? new Date(0).toISOString(), status: assignment ? "on-duty" : "off-duty" }; });
}
