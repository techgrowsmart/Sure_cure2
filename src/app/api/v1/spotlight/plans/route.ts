import { NextResponse } from "next/server";
import { SPOTLIGHT_PLANS } from "@/modules/spotlight/plans";
import { paymentGateway } from "@/modules/payments/razorpay.gateway";

export const runtime = "nodejs";
export async function GET() { return NextResponse.json({ plans: SPOTLIGHT_PLANS.filter(plan => plan.active), paymentGatewayConfigured: paymentGateway.configured() }); }
