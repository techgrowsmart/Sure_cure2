import { NextResponse } from "next/server";
import { apiError } from "@/modules/spotlight/http";
import { requireSpotlightIdentity } from "@/modules/spotlight/server-auth";
import { listOwnedThoughts } from "@/modules/thoughts/publishing";

export const runtime = "nodejs";
export async function GET() { try { const identity = await requireSpotlightIdentity(); const thoughts = await listOwnedThoughts(identity); return NextResponse.json({ thoughts }, { headers: { "Cache-Control": "no-store" } }); } catch (error) { return apiError(error); } }
