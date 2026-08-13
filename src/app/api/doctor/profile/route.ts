import { NextResponse } from "next/server";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";

export async function GET() {
  const { user } = await requireSessionUser();
  if (user.role !== "DOCTOR") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  // Mock implementation
  return NextResponse.json({ profile: { id: user.id, displayName: "Demo Doctor" } });
}

export async function PATCH(request: Request) {
  assertSameOrigin(request);
  const { user } = await requireSessionUser();
  if (user.role !== "DOCTOR") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  // Mock implementation
  return NextResponse.json({ error: "Mock mode - profile updates disabled" }, { status: 501 });
}
