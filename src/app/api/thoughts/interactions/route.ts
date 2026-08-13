import { NextResponse } from "next/server";
import { requireSpotlightIdentity } from "@/modules/spotlight/server-auth";
import { apiError, assertSameOrigin } from "@/modules/spotlight/http";
import { resolveDatabaseUserId, resolveFollowTarget, setDatabaseFollow, setDatabaseKeep, setDatabasePulse } from "@/modules/thoughts/prisma-repository";
import type { ThoughtPulse } from "@/types/thoughts";

const pulses: ThoughtPulse[] = ["heartbeat", "clear", "backing", "uplift", "grateful"];
export const runtime = "nodejs";
export async function POST(request: Request) { try { assertSameOrigin(request); const identity = await requireSpotlightIdentity(); const userId = await resolveDatabaseUserId(identity); if (!userId) throw new Error("UNAUTHENTICATED"); const body = await request.json() as Record<string, unknown>; const action = typeof body.action === "string" ? body.action : ""; const thoughtId = typeof body.thoughtId === "string" ? body.thoughtId : ""; const authorId = typeof body.authorId === "string" ? body.authorId : "";
  if (action === "pulse") { const pulse = body.pulseType as ThoughtPulse; if (!thoughtId || !pulses.includes(pulse)) return NextResponse.json({ error: "Valid thoughtId and pulseType are required." }, { status: 422 }); await setDatabasePulse(userId, thoughtId, pulse); return NextResponse.json({ selected: pulse }); }
  if (action === "remove-pulse") { if (!thoughtId) return NextResponse.json({ error: "thoughtId is required." }, { status: 422 }); await setDatabasePulse(userId, thoughtId); return NextResponse.json({ selected: null }); }
  if (action === "save" || action === "keep" || action === "unsave") { if (!thoughtId) return NextResponse.json({ error: "thoughtId is required." }, { status: 422 }); const keep = action !== "unsave"; await setDatabaseKeep(userId, thoughtId, keep); return NextResponse.json({ saved: keep }); }
  if (action === "follow" || action === "unfollow") { const target = await resolveFollowTarget(authorId); if (!target) return NextResponse.json({ error: "Author was not found." }, { status: 404 }); const follow = action === "follow"; await setDatabaseFollow(userId, target, follow); return NextResponse.json({ following: follow }); }
  return NextResponse.json({ error: "Unknown action." }, { status: 422 });
} catch (error) { return apiError(error); } }
