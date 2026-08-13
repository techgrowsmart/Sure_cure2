import { NextResponse } from "next/server";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";

export async function GET() {
  const { user } = await requireSessionUser();
  // Mock implementation
  return NextResponse.json({ id: user.id, name: "Demo Representative", email: user.email }, { headers: { "Cache-Control": "no-store" } });
}

export async function PATCH(request: Request) {
  assertSameOrigin(request);
  const { user } = await requireSessionUser();
  // Mock implementation
  return NextResponse.json({ error: "Mock mode - profile updates disabled" }, { status: 501 });
}
