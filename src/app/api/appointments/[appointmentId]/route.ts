import { NextResponse } from "next/server";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";

export async function PATCH(request: Request, { params }: { params: Promise<{ appointmentId: string }> }) {
  assertSameOrigin(request);
  const { user } = await requireSessionUser();
  const { appointmentId } = await params;
  // Mock implementation
  return NextResponse.json({ error: "Mock mode - appointment updates disabled" }, { status: 501 });
}
