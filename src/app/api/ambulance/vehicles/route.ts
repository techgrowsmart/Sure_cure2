import { NextResponse } from "next/server";
import { requireSessionUser } from "@/modules/auth/server";
import { listPrismaVehicles, managedAmbulanceOrganization } from "@/lib/ambulance/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const availableOnly = searchParams.get("availableOnly") === "true";
  const { user } = await requireSessionUser();
  const organization = await managedAmbulanceOrganization(user.id);
  if (!organization) return NextResponse.json({ error: "No managed ambulance provider found." }, { status: 403 });
  const vehicles = (await listPrismaVehicles(organization.id)).filter((vehicle) => !availableOnly || vehicle.operationalStatus === "available");

  return NextResponse.json({ vehicles }, { headers: { "Cache-Control": "no-store" } });
}
