import { NextResponse } from "next/server";
import { requireSessionUser } from "@/modules/auth/server";
import { listPrismaCrew, managedAmbulanceOrganization } from "@/lib/ambulance/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  void searchParams;
  const { user } = await requireSessionUser();
  const organization = await managedAmbulanceOrganization(user.id);
  if (!organization) return NextResponse.json({ error: "No managed ambulance provider found." }, { status: 403 });
  const crew = await listPrismaCrew(organization.id);
  return NextResponse.json({ crew }, { headers: { "Cache-Control": "no-store" } });
}
