import { NextResponse } from "next/server";
import { apiError, assertSameOrigin } from "@/modules/spotlight/http";
import { requireSpotlightIdentity } from "@/modules/spotlight/server-auth";
import { createCampaignPayment } from "@/modules/spotlight/service";

export const runtime = "nodejs";
export async function POST(request: Request, context: { params: Promise<{ campaignId: string }> }) { try { assertSameOrigin(request); const identity = await requireSpotlightIdentity(); const { campaignId } = await context.params; return NextResponse.json(await createCampaignPayment(identity, campaignId)); } catch (error) { return apiError(error); } }
