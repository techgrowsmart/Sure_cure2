import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";
import { managedAmbulanceOrganization } from "@/lib/ambulance/prisma";

export async function PATCH(request: Request, { params }: { params: Promise<{ vehicleId: string }> }) {
  assertSameOrigin(request);
  const { user } = await requireSessionUser();
  const organization = await managedAmbulanceOrganization(user.id);
  if (!organization) return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  const { vehicleId } = await params;
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request body." }, { status: 400 }); }

  const operationalStatus = typeof body.operationalStatus === "string" ? body.operationalStatus.trim() : undefined;
  const allowed = ["available", "offline", "maintenance"];
  if (!operationalStatus || !allowed.includes(operationalStatus)) {
    return NextResponse.json({ error: "operationalStatus must be available, offline, or maintenance." }, { status: 422 });
  }

  const vehicle = await prisma.ambulanceVehicle.findFirst({ where: { id: vehicleId, organizationId: organization.id }, include: { assignments: { where: { active: true } } } });
  if (!vehicle) return NextResponse.json({ error: "Vehicle not found." }, { status: 404 });
  if (vehicle.status === "ASSIGNED" || vehicle.assignments.length) return NextResponse.json({ error: "Assigned vehicles cannot be manually changed." }, { status: 409 });
  const next = await prisma.ambulanceVehicle.update({ where: { id: vehicle.id }, data: { status: operationalStatus === "available" ? "AVAILABLE" : operationalStatus === "offline" ? "OFFLINE" : "MAINTENANCE" } });
  return NextResponse.json({ vehicle: next }, { headers: { "Cache-Control": "no-store" } });
}
