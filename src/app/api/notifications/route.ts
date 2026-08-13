import { NextResponse } from "next/server";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";

export async function GET() {
  const { user } = await requireSessionUser();
  // Mock implementation
  return NextResponse.json({ notifications: [], unreadCount: 0 }, { headers: { "Cache-Control": "no-store" } });
}

export async function PATCH(request: Request) {
  assertSameOrigin(request);
  const { user } = await requireSessionUser();
  const body = await request.json() as { action?: string };
  if (body.action !== "read-all") return NextResponse.json({ error: "Invalid action." }, { status: 422 });
  // Mock implementation
  return NextResponse.json({ notifications: [], unreadCount: 0 });
}
