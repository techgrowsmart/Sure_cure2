import { NextResponse } from "next/server";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";

export async function PATCH(request: Request, { params }: { params: Promise<{ vehicleId: string }> }) {
  assertSameOrigin(request);
  const { user } = await requireSessionUser();
  const { vehicleId } = await params;
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request body." }, { status: 400 }); }

  const operationalStatus = typeof body.operationalStatus === "string" ? body.operationalStatus.trim() : undefined;
  const allowed = ["available", "offline", "maintenance"];
  if (!operationalStatus || !allowed.includes(operationalStatus)) {
    return NextResponse.json({ error: "operationalStatus must be available, offline, or maintenance." }, { status: 422 });
  }

  // Mock implementation
  return NextResponse.json({ error: "Mock mode - vehicle management disabled" }, { status: 501 });
}
