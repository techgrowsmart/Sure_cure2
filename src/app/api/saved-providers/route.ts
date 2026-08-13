import { NextResponse } from "next/server";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";

export async function GET() {
  const { user } = await requireSessionUser();
  // Mock implementation
  return NextResponse.json({ items: [] }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  assertSameOrigin(request);
  const { user } = await requireSessionUser();
  const body = await request.json() as { kind?: "doctor" | "facility"; id?: string; saved?: boolean };
  if (!body.id || !body.kind) return NextResponse.json({ error: "Provider is required." }, { status: 422 });
  // Mock implementation
  return NextResponse.json({ saved: body.saved !== false });
}
