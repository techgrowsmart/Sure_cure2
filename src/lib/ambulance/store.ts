import "server-only";
import { AmbulanceVehicle, AmbulanceCrewMember } from "@/types";
import { ambulanceProviders } from "@/data/demo/ambulance";
import { mockAmbulanceFleet } from "@/data/mockAmbulanceFleet";
import { mockAmbulanceCrew } from "@/data/mockAmbulanceCrew";

export interface AmbulanceProviderOrganization {
  id: string;
  legalName: string;
  displayName: string;
  registrationNumber?: string;
  organizationType: string;
  verificationStatus: "pending" | "verified" | "rejected";
  operationalStatus: "active" | "suspended" | "closed";
  primaryContact?: string;
  publicPhone: string;
  publicWhatsApp?: string;
  email?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  emergencySupportEnabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export type OperationalStatus =
  | "available"
  | "assigned"
  | "en-route"
  | "at-scene"
  | "transporting"
  | "maintenance"
  | "offline";

export interface VehicleRecord extends AmbulanceVehicle {
  providerOrganizationId: string;
  internalCallSign?: string;
  operationalStatus: OperationalStatus;
  verificationStatus: "pending" | "verified" | "rejected";
  oxygenAvailable?: boolean;
  defibrillatorAvailable?: boolean;
  ventilatorAvailable?: boolean;
  stretcherType?: string;
  currentCrewIds?: string[];
  currentAssignmentId?: string;
  lastKnownLatitude?: number;
  lastKnownLongitude?: number;
  lastLocationUpdatedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export type CrewRole = "driver" | "paramedic" | "emt" | "nurse" | "doctor";
export type EmploymentStatus = "active" | "inactive";
export type AvailabilityStatus = "on-duty" | "off-duty" | "on-trip";

export interface CrewRecord extends AmbulanceCrewMember {
  providerOrganizationId: string;
  email?: string;
  licenseNumber?: string;
  verificationStatus: "pending" | "verified" | "rejected";
  employmentStatus: EmploymentStatus;
  availabilityStatus: AvailabilityStatus;
  shiftStart?: string;
  shiftEnd?: string;
  currentVehicleId?: string;
  currentRequestId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DispatchEvent {
  id: string;
  requestId: string;
  providerId?: string;
  vehicleId?: string;
  crewIds?: string[];
  eventType:
    | "request-created"
    | "provider-accepted"
    | "vehicle-assigned"
    | "crew-assigned"
    | "dispatched"
    | "arrived-pickup"
    | "departed-pickup"
    | "arrived-destination"
    | "completed"
    | "cancelled";
  actorUserId?: string;
  actorRole?: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

type ProviderStore = Map<string, AmbulanceProviderOrganization>;
type VehicleStore = Map<string, VehicleRecord>;
type CrewStore = Map<string, CrewRecord>;
type AuditStore = Map<string, DispatchEvent>;

const PROVIDER_KEY = Symbol.for("surecure.ambulance.providers");
const VEHICLE_KEY = Symbol.for("surecure.ambulance.vehicles");
const CREW_KEY = Symbol.for("surecure.ambulance.crew");
const AUDIT_KEY = Symbol.for("surecure.ambulance.audit");

function now() {
  return new Date().toISOString();
}

function providerStore(): ProviderStore {
  const root = globalThis as typeof globalThis & { [PROVIDER_KEY]?: ProviderStore };
  if (!root[PROVIDER_KEY]) {
    root[PROVIDER_KEY] = new Map(
      ambulanceProviders.map((p) => [
        p.id,
        {
          id: p.id,
          legalName: p.name,
          displayName: p.name,
          organizationType: "ambulance-provider",
          verificationStatus: p.verified ? "verified" : "pending",
          operationalStatus: "active",
          publicPhone: p.phone,
          publicWhatsApp: p.whatsappContact?.whatsappNumber,
          emergencySupportEnabled: true,
          createdAt: now(),
          updatedAt: now(),
        } satisfies AmbulanceProviderOrganization,
      ]),
    );
  }
  return root[PROVIDER_KEY];
}

function vehicleStore(): VehicleStore {
  const root = globalThis as typeof globalThis & { [VEHICLE_KEY]?: VehicleStore };
  if (!root[VEHICLE_KEY]) {
    root[VEHICLE_KEY] = new Map(
      mockAmbulanceFleet.map((v) => {
        const demoProvider = ambulanceProviders[0]?.id ?? "metro-emergency";
        const record: VehicleRecord = {
          ...v,
          providerOrganizationId: demoProvider,
          internalCallSign: v.vehicleId,
          operationalStatus: v.availability === "maintenance" ? "maintenance" : v.availability === "available" ? "available" : "assigned",
          verificationStatus: "verified",
          currentCrewIds: [],
          currentAssignmentId: v.currentAssignment,
          createdAt: now(),
          updatedAt: now(),
        };
        return [v.id, record];
      }),
    );
  }
  return root[VEHICLE_KEY];
}

function crewStore(): CrewStore {
  const root = globalThis as typeof globalThis & { [CREW_KEY]?: CrewStore };
  if (!root[CREW_KEY]) {
    const vehicles = vehicleStore();
    root[CREW_KEY] = new Map(
      mockAmbulanceCrew.map((c) => {
        const vehicle = [...vehicles.values()].find((v) => v.vehicleId === c.assignedVehicle);
        const demoProvider = ambulanceProviders[0]?.id ?? "metro-emergency";
        const record: CrewRecord = {
          ...c,
          providerOrganizationId: demoProvider,
          verificationStatus: "verified",
          employmentStatus: "active",
          availabilityStatus: c.status as AvailabilityStatus,
          currentVehicleId: vehicle?.id,
          createdAt: now(),
          updatedAt: now(),
        };
        return [c.id, record];
      }),
    );
  }
  return root[CREW_KEY];
}

function auditStore(): AuditStore {
  const root = globalThis as typeof globalThis & { [AUDIT_KEY]?: AuditStore };
  root[AUDIT_KEY] ??= new Map<string, DispatchEvent>();
  return root[AUDIT_KEY];
}

export function getProviderById(id: string) {
  return providerStore().get(id);
}

export function listProviders() {
  return [...providerStore().values()];
}

export function getVehicleById(id: string) {
  return vehicleStore().get(id);
}

export function listVehicles(providerId?: string) {
  const all = [...vehicleStore().values()];
  return providerId ? all.filter((v) => v.providerOrganizationId === providerId) : all;
}

export function getCrewById(id: string) {
  return crewStore().get(id);
}

export function listCrew(providerId?: string) {
  const all = [...crewStore().values()];
  return providerId ? all.filter((c) => c.providerOrganizationId === providerId) : all;
}

export function recordDispatchEvent(event: Omit<DispatchEvent, "id" | "createdAt">) {
  const id = `EVT-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 5).toUpperCase()}`;
  const createdAt = now();
  const record: DispatchEvent = { ...event, id, createdAt };
  auditStore().set(id, record);
  return record;
}

export function listDispatchEvents(requestId?: string) {
  const all = [...auditStore().values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return requestId ? all.filter((e) => e.requestId === requestId) : all;
}

export function setVehicle(record: VehicleRecord) {
  record.updatedAt = now();
  vehicleStore().set(record.id, record);
  return record;
}

export function setCrew(record: CrewRecord) {
  record.updatedAt = now();
  crewStore().set(record.id, record);
  return record;
}
