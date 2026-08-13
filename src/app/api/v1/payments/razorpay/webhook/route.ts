import { NextResponse } from "next/server";
import { paymentGateway } from "@/modules/payments/razorpay.gateway";
import { spotlightRepository } from "@/modules/spotlight/repository";
import { activateFromWebhook, markPaymentFromWebhook } from "@/modules/spotlight/service";

export const runtime = "nodejs";
export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-razorpay-signature") ?? "";
  const eventId = request.headers.get("x-razorpay-event-id") ?? "";
  if (!signature || !eventId || !paymentGateway.verifyWebhook(rawBody, signature)) return NextResponse.json({ error: "INVALID_WEBHOOK_SIGNATURE" }, { status: 400 });
  if (await spotlightRepository.hasProcessedWebhook(eventId)) return NextResponse.json({ ok: true, duplicate: true });
  const event = JSON.parse(rawBody) as { event?: string; payload?: { payment?: { entity?: { id?: string; order_id?: string } }; refund?: { entity?: { payment_id?: string } } } };
  if (["payment.captured", "order.paid"].includes(event.event ?? "")) { const payment = event.payload?.payment?.entity; if (payment?.id && payment.order_id) await activateFromWebhook(payment.order_id, payment.id); }
  if (event.event === "payment.failed") { const payment = event.payload?.payment?.entity; if (payment?.order_id) await markPaymentFromWebhook(payment.order_id, "FAILED", payment.id); }
  if (event.event === "refund.processed") { const paymentId = event.payload?.refund?.entity?.payment_id; if (paymentId) { const payment = await spotlightRepository.getPaymentByProviderId(paymentId); if (payment) await markPaymentFromWebhook(payment.razorpayOrderId, "REFUNDED", paymentId); } }
  await spotlightRepository.markWebhookProcessed(eventId);
  return NextResponse.json({ ok: true });
}
