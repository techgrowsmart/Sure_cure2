import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireSessionUser } from "@/modules/auth/server";
import { listPrismaCrew, listPrismaVehicles, managedAmbulanceOrganization } from "@/lib/ambulance/prisma";

export async function GET() {
  const { user } = await requireSessionUser();
  const organization = await managedAmbulanceOrganization(user.id);
  if (!organization) return NextResponse.json({ error: "No managed ambulance provider found." }, { status: 403 });
  const [vehicles, crew, requests] = await Promise.all([
    listPrismaVehicles(organization.id),
    listPrismaCrew(organization.id),
    prisma.ambulanceRequest.findMany({ where: { organizationId: organization.id }, include: { patient: true, vehicle: true }, orderBy: { requestedAt: "desc" }, take: 20 }),
  ]);
  const active = requests.filter((request) => !["COMPLETED", "CANCELLED"].includes(request.status));
  const startOfDay = new Date(); startOfDay.setHours(0, 0, 0, 0);
  return NextResponse.json({
    metrics: { activeRequests: active.length, totalFleet: vehicles.length, availableVehicles: vehicles.filter((vehicle) => vehicle.operationalStatus === "available").length, onDutyCrew: crew.filter((member) => member.availabilityStatus !== "off-duty").length, completedToday: requests.filter((request) => request.status === "COMPLETED" && request.completedAt && request.completedAt >= startOfDay).length },
    activeRequests: active.slice(0, 5).map((request) => ({
      id: request.id,
      careType: "ambulance",
      status: request.status === "REQUESTED" ? "new" : request.status === "DISPATCHED" ? "en-route" : request.status === "VEHICLE_ASSIGNED" || request.status === "ACCEPTED" ? "assigned" : request.status.toLowerCase(),
      priority: "urgent",
      patientName: request.patient.displayName,
      patientContact: request.patient.phone ?? "Not provided",
      pickupAddress: request.pickupAddress,
      destination: request.destinationAddress,
      providerId: organization.id,
      providerName: organization.name,
      assignedVehicle: request.vehicle?.registrationNumber,
      acceptedAt: request.acceptedAt?.toISOString(),
      dispatchedAt: request.dispatchedAt?.toISOString(),
      completedAt: request.completedAt?.toISOString(),
      cancelledAt: request.cancelledAt?.toISOString(),
      createdAt: request.requestedAt.toISOString(),
      updatedAt: (request.completedAt ?? request.dispatchedAt ?? request.acceptedAt ?? request.requestedAt).toISOString(),
    })),
    vehicles: vehicles.slice(0, 4),
    recentEvents: [],
  }, { headers: { "Cache-Control": "no-store" } });
}
