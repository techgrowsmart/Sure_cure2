import { NextResponse } from "next/server";
import { apiError, assertSameOrigin } from "@/modules/spotlight/http";
import { requireSpotlightIdentity } from "@/modules/spotlight/server-auth";
import { createOwnedThought } from "@/modules/thoughts/publishing";
import { assertThoughtRateLimit } from "@/modules/thoughts/rate-limit";

export const runtime = "nodejs";
export async function POST(request: Request) { try { assertSameOrigin(request); const identity = await requireSpotlightIdentity(); assertThoughtRateLimit(`publish:${identity.userId}`, 10, 300_000); const thought = await createOwnedThought(identity, await request.json()); return NextResponse.json({ thought }, { status: 201 }); } catch (error) { return apiError(error); } }
