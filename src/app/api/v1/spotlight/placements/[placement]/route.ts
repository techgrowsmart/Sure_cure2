import { NextResponse } from "next/server";
import type { SpotlightPlacement } from "@/modules/spotlight/domain";
import { getEligibleSpotlightCampaigns } from "@/modules/spotlight/service";
import { getPromotableEntityFromDatabase } from "@/modules/spotlight/entities";
import { apiError } from "@/modules/spotlight/http";

export const runtime = "nodejs";
export async function GET(request: Request, context: { params: Promise<{ placement: string }> }) { try { const { placement } = await context.params; const url = new URL(request.url); const campaigns = await getEligibleSpotlightCampaigns({ viewerRole: "patient", placement: placement as SpotlightPlacement, viewerBroadLocation: { countryCode: "IN", stateCode: url.searchParams.get("state") ?? "IN-WB", districtId: url.searchParams.get("district") ?? undefined, cityId: url.searchParams.get("city") ?? undefined } }); const items = await Promise.all(campaigns.map(async campaign => ({ campaign, profile: await getPromotableEntityFromDatabase(campaign.promoterEntityId) }))); return NextResponse.json({ items: items.filter(item => item.profile) }); } catch (error) { return apiError(error); } }
