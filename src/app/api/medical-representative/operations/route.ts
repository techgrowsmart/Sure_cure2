import { NextResponse } from "next/server";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";

export async function GET(request: Request) {
  const { user } = await requireSessionUser();
  if (user.role !== "MEDICAL_REPRESENTATIVE") return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  // Mock implementation
  return NextResponse.json({ items: [] }, { headers: { "Cache-Control": "no-store" } });
}

export async function PATCH(request: Request) {
  assertSameOrigin(request);
  const { user } = await requireSessionUser();
  if (user.role !== "MEDICAL_REPRESENTATIVE") return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  // Mock implementation
  return NextResponse.json({ error: "Mock mode - operations disabled" }, { status: 501 });
}
