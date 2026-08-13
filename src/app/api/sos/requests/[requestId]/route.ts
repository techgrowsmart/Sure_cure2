import { NextResponse } from "next/server";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";

export async function GET(_request: Request, { params }: { params: Promise<{ requestId: string }> }) {
  const { user } = await requireSessionUser();
  const { requestId } = await params;
  // Mock implementation
  return NextResponse.json({ error: "SOS request not found." }, { status: 404 });
}

export async function PATCH(request: Request, { params }: { params: Promise<{ requestId: string }> }) {
  assertSameOrigin(request);
  const { user } = await requireSessionUser();
  const { requestId } = await params;
  // Mock implementation
  return NextResponse.json({ error: "Mock mode - SOS request updates disabled" }, { status: 501 });
}
