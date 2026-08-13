import { NextResponse } from "next/server";
import { apiError, assertSameOrigin } from "@/modules/spotlight/http";
import { requireSpotlightIdentity } from "@/modules/spotlight/server-auth";
import { updateOwnedThought } from "@/modules/thoughts/publishing";

export const runtime = "nodejs";
export async function PATCH(request: Request, context: { params: Promise<{ thoughtId: string }> }) { try { assertSameOrigin(request); const identity = await requireSpotlightIdentity(); const { thoughtId } = await context.params; return NextResponse.json({ thought: await updateOwnedThought(identity, thoughtId, await request.json()) }); } catch (error) { return apiError(error); } }
