import { NextResponse } from "next/server";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";

export async function PATCH(request: Request, { params }: { params: Promise<{ notificationId: string }> }) {
  assertSameOrigin(request);
  const { user } = await requireSessionUser();
  const { notificationId } = await params;
  // Mock implementation
  return NextResponse.json({ updated: true });
}
