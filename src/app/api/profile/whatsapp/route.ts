import { NextResponse } from "next/server";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";

export async function GET() {
  const { user } = await requireSessionUser();
  // Mock implementation
  return NextResponse.json({ number: "", enabled: false });
}

export async function PATCH(request: Request) {
  assertSameOrigin(request);
  const { user } = await requireSessionUser();
  const body = await request.json() as { number?: string; enabled?: boolean };
  const number = body.number?.replace(/[^+\d]/g, "").slice(0, 20) ?? "";
  if (body.enabled && number.replace(/\D/g, "").length < 10) {
    return NextResponse.json({ error: "A valid public business number is required." }, { status: 422 });
  }
  // Mock implementation
  return NextResponse.json({ number, enabled: body.enabled === true });
}
