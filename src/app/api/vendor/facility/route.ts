import { NextResponse } from "next/server";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";

export async function GET() {
  const { user } = await requireSessionUser();
  // Mock implementation
  return NextResponse.json({ entity: { id: "demo-facility", name: "Demo Facility" } }, { headers: { "Cache-Control": "no-store" } });
}

export async function PUT(request: Request) {
  assertSameOrigin(request);
  const { user } = await requireSessionUser();
  // Mock implementation
  return NextResponse.json({ error: "Mock mode - facility updates disabled" }, { status: 501 });
}
