import "server-only";
import { SOSRequestRecord, SOSRequestStatus } from "@/lib/sos/types";
import { sosStore } from "@/lib/sos/store";
import {
  getVehicleById,
  getCrewById,
  setVehicle,
  setCrew,
  recordDispatchEvent,
  listVehicles,
  listCrew,
  VehicleRecord,
  CrewRecord,
} from "@/lib/ambulance/store";

export type AmbulanceOperationResult =
  | { ok: true; record: SOSRequestRecord }
  | { ok: false; error: string };

const stateMachine: Record<SOSRequestStatus, SOSRequestStatus[]> = {
  new: ["assigned", "cancelled"],
  assigned: ["en-route", "cancelled"],
  "en-route": ["completed", "cancelled"],
  completed: [],
  cancelled: [],
};

function now() {
  return new Date().toISOString();
}

function findCrewForVehicle(vehicle: VehicleRecord, providerId: string): CrewRecord[] {
  const all = [...listCrew(providerId)];
  return all.filter(
    (c) =>
      c.currentVehicleId === vehicle.id &&
      c.employmentStatus === "active" &&
      c.availabilityStatus !== "off-duty" &&
      c.availabilityStatus !== "on-trip" &&
      !c.currentRequestId,
  );
}

export function eligibleVehicles(providerId: string, requiredType?: string) {
  return listVehicles(providerId).filter(
    (v) =>
      v.providerOrganizationId === providerId &&
      v.verificationStatus === "verified" &&
      v.operationalStatus === "available" &&
      (!requiredType || v.type === requiredType),
  );
}

export function acceptRequest(requestId: string, providerId: string, providerName: string, actorId?: string, actorRole?: string): AmbulanceOperationResult {
  const request = sosStore().get(requestId);
  if (!request) return { ok: false, error: "SOS request not found." };
  if (request.status !== "new") return { ok: false, error: "Request is no longer available for acceptance." };
  if (request.providerId && request.providerId !== providerId) {
    return { ok: false, error: "Request is no longer available." };
  }

  const next: SOSRequestRecord = {
    ...request,
    providerId,
    providerName,
    acceptedAt: now(),
    updatedAt: now(),
  };
  sosStore().set(requestId, next);
  recordDispatchEvent({
    requestId,
    providerId,
    eventType: "provider-accepted",
    actorUserId: actorId,
    actorRole,
    metadata: { providerName },
  });
  return { ok: true, record: next };
}

export function assignVehicle(requestId: string, providerId: string, vehicleId: string, actorId?: string, actorRole?: string): AmbulanceOperationResult {
  const request = sosStore().get(requestId);
  if (!request) return { ok: false, error: "SOS request not found." };
  if (!["new", "assigned"].includes(request.status)) {
    return { ok: false, error: "Request cannot be assigned in its current state." };
  }

  const vehicle = getVehicleById(vehicleId);
  if (!vehicle) return { ok: false, error: "Vehicle not found." };
  if (vehicle.providerOrganizationId !== providerId) return { ok: false, error: "Vehicle does not belong to this provider." };
  if (vehicle.verificationStatus !== "verified") return { ok: false, error: "Vehicle is not verified." };
  if (vehicle.operationalStatus !== "available") return { ok: false, error: "That ambulance is no longer available. Choose another unit." };

  const crew = findCrewForVehicle(vehicle, providerId);
  if (crew.length === 0) return { ok: false, error: "Selected vehicle has no available on-duty crew." };

  const nextRequest: SOSRequestRecord = {
    ...request,
    status: "assigned",
    providerId,
    providerName: vehicle.providerOrganizationId === providerId ? request.providerName : undefined,
    assignedVehicle: vehicle.vehicleId,
    assignedCrewIds: crew.map((c) => c.id),
    updatedAt: now(),
  };

  const nextVehicle: VehicleRecord = {
    ...vehicle,
    operationalStatus: "assigned",
    currentAssignmentId: requestId,
    currentCrewIds: crew.map((c) => c.id),
    updatedAt: now(),
  };

  const crewUpdates = crew.map((c) => ({
    ...c,
    availabilityStatus: "on-trip" as const,
    currentRequestId: requestId,
    updatedAt: now(),
  }));

  sosStore().set(requestId, nextRequest);
  setVehicle(nextVehicle);
  crewUpdates.forEach(setCrew);

  recordDispatchEvent({
    requestId,
    providerId,
    vehicleId: vehicle.id,
    crewIds: crew.map((c) => c.id),
    eventType: "vehicle-assigned",
    actorUserId: actorId,
    actorRole,
    metadata: { vehicleId: vehicle.vehicleId },
  });
  recordDispatchEvent({
    requestId,
    providerId,
    vehicleId: vehicle.id,
    crewIds: crew.map((c) => c.id),
    eventType: "crew-assigned",
    actorUserId: actorId,
    actorRole,
    metadata: { crewIds: crew.map((c) => c.id) },
  });

  return { ok: true, record: nextRequest };
}

export function dispatchVehicle(requestId: string, providerId: string, actorId?: string, actorRole?: string): AmbulanceOperationResult {
  const request = sosStore().get(requestId);
  if (!request) return { ok: false, error: "SOS request not found." };
  if (request.status !== "assigned") return { ok: false, error: "Request must be assigned before dispatch." };
  if (request.providerId !== providerId) return { ok: false, error: "Request is not assigned to this provider." };
  if (!request.assignedVehicle) return { ok: false, error: "No vehicle assigned." };

  const vehicle = [...listVehicles(providerId)].find((v) => v.vehicleId === request.assignedVehicle);
  if (!vehicle) return { ok: false, error: "Assigned vehicle not found." };
  if (vehicle.operationalStatus !== "assigned" || vehicle.currentAssignmentId !== requestId) {
    return { ok: false, error: "Assigned vehicle is not available for dispatch." };
  }

  const nextRequest: SOSRequestRecord = {
    ...request,
    status: "en-route",
    dispatchedAt: now(),
    updatedAt: now(),
  };

  const nextVehicle: VehicleRecord = {
    ...vehicle,
    operationalStatus: "en-route",
    updatedAt: now(),
  };

  sosStore().set(requestId, nextRequest);
  setVehicle(nextVehicle);

  recordDispatchEvent({
    requestId,
    providerId,
    vehicleId: vehicle.id,
    crewIds: request.assignedCrewIds,
    eventType: "dispatched",
    actorUserId: actorId,
    actorRole,
  });

  return { ok: true, record: nextRequest };
}

export function completeRequest(requestId: string, providerId: string, actorId?: string, actorRole?: string): AmbulanceOperationResult {
  const request = sosStore().get(requestId);
  if (!request) return { ok: false, error: "SOS request not found." };
  if (request.status !== "en-route") return { ok: false, error: "Request must be in transport before completion." };
  if (request.providerId !== providerId) return { ok: false, error: "Request is not assigned to this provider." };

  const vehicle = request.assignedVehicle ? [...listVehicles(providerId)].find((v) => v.vehicleId === request.assignedVehicle) : undefined;

  const nextRequest: SOSRequestRecord = {
    ...request,
    status: "completed",
    completedAt: now(),
    updatedAt: now(),
  };

  sosStore().set(requestId, nextRequest);

  if (vehicle) {
    const nextVehicle: VehicleRecord = {
      ...vehicle,
      operationalStatus: "available",
      currentAssignmentId: undefined,
      currentCrewIds: [],
      updatedAt: now(),
    };
    setVehicle(nextVehicle);
  }

  if (request.assignedCrewIds) {
    for (const crewId of request.assignedCrewIds) {
      const crew = getCrewById(crewId);
      if (crew) {
        setCrew({
          ...crew,
          availabilityStatus: "on-duty",
          currentVehicleId: undefined,
          currentRequestId: undefined,
          updatedAt: now(),
        });
      }
    }
  }

  recordDispatchEvent({
    requestId,
    providerId,
    vehicleId: vehicle?.id,
    crewIds: request.assignedCrewIds,
    eventType: "completed",
    actorUserId: actorId,
    actorRole,
  });

  return { ok: true, record: nextRequest };
}

export function cancelRequest(requestId: string, providerId: string, reason?: string, actorId?: string, actorRole?: string): AmbulanceOperationResult {
  const request = sosStore().get(requestId);
  if (!request) return { ok: false, error: "SOS request not found." };
  if (request.providerId && request.providerId !== providerId) return { ok: false, error: "Request is not assigned to this provider." };
  if (!stateMachine[request.status].includes("cancelled")) {
    return { ok: false, error: "Request cannot be cancelled in its current state." };
  }

  const vehicle = request.assignedVehicle ? [...listVehicles(providerId)].find((v) => v.vehicleId === request.assignedVehicle) : undefined;

  const nextRequest: SOSRequestRecord = {
    ...request,
    status: "cancelled",
    cancelledAt: now(),
    updatedAt: now(),
  };

  sosStore().set(requestId, nextRequest);

  if (vehicle && vehicle.currentAssignmentId === requestId) {
    const nextVehicle: VehicleRecord = {
      ...vehicle,
      operationalStatus: "available",
      currentAssignmentId: undefined,
      currentCrewIds: [],
      updatedAt: now(),
    };
    setVehicle(nextVehicle);
  }

  if (request.assignedCrewIds) {
    for (const crewId of request.assignedCrewIds) {
      const crew = getCrewById(crewId);
      if (crew && crew.currentRequestId === requestId) {
        setCrew({
          ...crew,
          availabilityStatus: "on-duty",
          currentVehicleId: undefined,
          currentRequestId: undefined,
          updatedAt: now(),
        });
      }
    }
  }

  recordDispatchEvent({
    requestId,
    providerId,
    vehicleId: vehicle?.id,
    crewIds: request.assignedCrewIds,
    eventType: "cancelled",
    actorUserId: actorId,
    actorRole,
    metadata: { reason },
  });

  return { ok: true, record: nextRequest };
}
