import { NextResponse } from "next/server";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";

export async function GET() {
  const { user } = await requireSessionUser();
  // Mock implementation
  return NextResponse.json({ requests: [] }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  assertSameOrigin(request);
  const { user } = await requireSessionUser();
  if (user.role !== "PATIENT") return NextResponse.json({ error: "Only Patients can request SOS care." }, { status: 403 });
  // Mock implementation
  return NextResponse.json({ error: "Mock mode - SOS requests disabled" }, { status: 501 });
}
