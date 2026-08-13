import { NextResponse } from "next/server";
import { requireSpotlightIdentity } from "@/modules/spotlight/server-auth";
export async function POST() { try { const identity = await requireSpotlightIdentity(); return NextResponse.json({ role: identity.role, canManageSpotlight: identity.permissions.length > 0 }); } catch { return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 }); } }
