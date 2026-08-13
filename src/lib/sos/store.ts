import "server-only";
import type { CreateSOSRequestInput, SOSRequestRecord, SOSRequestStatus } from "./types";

const STORE_KEY = Symbol.for("surecure.sos-request-store");
type SOSStore = Map<string, SOSRequestRecord>;

export function sosStore(): SOSStore {
  const root = globalThis as typeof globalThis & { [STORE_KEY]?: SOSStore };
  root[STORE_KEY] ??= new Map<string, SOSRequestRecord>();
  return root[STORE_KEY];
}

function requestId() {
  const stamp = Date.now().toString(36).toUpperCase();
  const suffix = crypto.randomUUID().slice(0, 5).toUpperCase();
  return `SOS-${stamp}-${suffix}`;
}

export function listSOSRequests() {
  return [...sosStore().values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function getSOSRequest(id: string) {
  return sosStore().get(id);
}

export function createSOSRequest(input: CreateSOSRequestInput) {
  const now = new Date();
  const duplicate = listSOSRequests().find((item) =>
    item.patientContact === input.patientContact &&
    !["completed", "cancelled"].includes(item.status) &&
    now.getTime() - new Date(item.createdAt).getTime() < 30_000,
  );
  if (duplicate) return { record: duplicate, duplicate: true };
  const timestamp = now.toISOString();
  const record: SOSRequestRecord = {
    id: requestId(),
    careType: input.careType,
    status: "new",
    priority: input.critical ? "critical" : "urgent",
    patientName: input.patientName,
    patientContact: input.patientContact,
    pickupAddress: input.pickupAddress,
    destination: input.destination,
    medicalNotes: input.medicalNotes,
    providerId: input.providerId,
    providerName: input.providerName,
    coordinates: input.coordinates,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  sosStore().set(record.id, record);
  return { record, duplicate: false };
}

export function updateSOSRequest(id: string, patch: { status: SOSRequestStatus; assignedVehicle?: string }) {
  const current = sosStore().get(id);
  if (!current) return null;
  const allowed: Record<SOSRequestStatus, SOSRequestStatus[]> = {
    new: ["assigned", "cancelled"],
    assigned: ["en-route", "cancelled"],
    "en-route": ["completed", "cancelled"],
    completed: [],
    cancelled: [],
  };
  if (!allowed[current.status].includes(patch.status)) return undefined;
  const next = { ...current, ...patch, updatedAt: new Date().toISOString() };
  sosStore().set(id, next);
  return next;
}
