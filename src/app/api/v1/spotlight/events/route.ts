import { NextResponse } from "next/server";
import { apiError, assertSameOrigin } from "@/modules/spotlight/http";
import { recordSpotlightEvent } from "@/modules/spotlight/service";

export const runtime = "nodejs";
export async function POST(request: Request) { try { assertSameOrigin(request); const body = await request.json(); const recorded = await recordSpotlightEvent({ campaignId: body.campaignId, type: body.type, placement: body.placement, viewerRole: body.viewerRole ?? "patient", broadGeo: body.broadGeo ?? {}, dedupeToken: body.dedupeToken }); return NextResponse.json({ recorded }); } catch (error) { return apiError(error); } }
