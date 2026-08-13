import { NextResponse } from "next/server";
import { apiError, assertSameOrigin } from "@/modules/spotlight/http";
import { requireSpotlightIdentity } from "@/modules/spotlight/server-auth";
import { verifyCampaignPayment } from "@/modules/spotlight/service";

export const runtime = "nodejs";
export async function POST(request: Request) { try { assertSameOrigin(request); const identity = await requireSpotlightIdentity(); const body = await request.json(); return NextResponse.json({ campaign: await verifyCampaignPayment(identity, { razorpayOrderId: body.razorpay_order_id, razorpayPaymentId: body.razorpay_payment_id, razorpaySignature: body.razorpay_signature }) }); } catch (error) { return apiError(error); } }
