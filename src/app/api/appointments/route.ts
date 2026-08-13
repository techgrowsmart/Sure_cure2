import { NextResponse } from "next/server";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";

export async function GET() {
  const { user } = await requireSessionUser();
  return NextResponse.json({ appointments: [] }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  assertSameOrigin(request);
  const { user } = await requireSessionUser();
  // Mock appointment creation
  return NextResponse.json({ error: "Mock mode - appointments disabled" }, { status: 501 });
}
