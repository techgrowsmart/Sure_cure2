import { NextResponse } from "next/server";
import { createCampaign } from "@/modules/spotlight/service";
import { spotlightRepository } from "@/modules/spotlight/repository";
import { requireSpotlightIdentity } from "@/modules/spotlight/server-auth";
import { assertCanManageSpotlight } from "@/modules/spotlight/permissions";
import { apiError, assertSameOrigin } from "@/modules/spotlight/http";

export const runtime = "nodejs";
export async function GET() { try { const identity = await requireSpotlightIdentity(); assertCanManageSpotlight(identity); return NextResponse.json({ campaigns: await spotlightRepository.listCampaigns(identity.userId), payments: await spotlightRepository.listPayments(identity.userId) }); } catch (error) { return apiError(error); } }
export async function POST(request: Request) { try { assertSameOrigin(request); const identity = await requireSpotlightIdentity(); assertCanManageSpotlight(identity); return NextResponse.json({ campaign: await createCampaign(identity, await request.json()) }, { status: 201 }); } catch (error) { return apiError(error); } }
