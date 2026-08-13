import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";
import { managedAmbulanceOrganization } from "@/lib/ambulance/prisma";

export async function PATCH(request: Request, { params }: { params: Promise<{ crewId: string }> }) {
  assertSameOrigin(request);
  const { user } = await requireSessionUser();
  const organization = await managedAmbulanceOrganization(user.id);
  if (!organization) return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  const { crewId } = await params;
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request body." }, { status: 400 }); }

  const availabilityStatus = typeof body.availabilityStatus === "string" ? body.availabilityStatus.trim() : undefined;
  const allowed = ["on-duty", "off-duty"];
  if (!availabilityStatus || !allowed.includes(availabilityStatus)) {
    return NextResponse.json({ error: "availabilityStatus must be on-duty or off-duty." }, { status: 422 });
  }

  const crew = await prisma.ambulanceCrew.findFirst({ where: { id: crewId, assignments: { some: { vehicle: { organizationId: organization.id } } } }, include: { assignments: { where: { active: true, vehicle: { organizationId: organization.id } } } } });
  if (!crew) return NextResponse.json({ error: "Crew member not found." }, { status: 404 });
  if (availabilityStatus === "off-duty" && crew.assignments.length) return NextResponse.json({ error: "Assigned crew cannot be marked off duty." }, { status: 409 });
  const next = crew;
  return NextResponse.json({ crew: next }, { headers: { "Cache-Control": "no-store" } });
}
