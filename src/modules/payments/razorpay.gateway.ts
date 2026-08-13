import "server-only";
import type { PaymentGateway, PaymentOrderRequest, PaymentOrderResult } from "./payment.types";
import { verifyRazorpayPaymentSignature, verifyRazorpayWebhookSignature } from "./razorpay.signature";

export class RazorpayPaymentGateway implements PaymentGateway {
  configured() { return Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET && process.env.RAZORPAY_WEBHOOK_SECRET); }
  publicKeyId() { return process.env.RAZORPAY_KEY_ID; }
  async createOrder(request: PaymentOrderRequest): Promise<PaymentOrderResult> { const key = process.env.RAZORPAY_KEY_ID; const secret = process.env.RAZORPAY_KEY_SECRET; if (!key || !secret) throw new Error("PAYMENT_GATEWAY_NOT_CONFIGURED"); const response = await fetch("https://api.razorpay.com/v1/orders", { method: "POST", headers: { Authorization: `Basic ${Buffer.from(`${key}:${secret}`).toString("base64")}`, "Content-Type": "application/json" }, body: JSON.stringify({ amount: request.amountPaise, currency: request.currency, receipt: request.receipt, notes: request.notes }) }); if (!response.ok) throw new Error(`RAZORPAY_ORDER_FAILED:${response.status}`); return response.json(); }
  async fetchPaymentStatus(paymentId: string) { const key = process.env.RAZORPAY_KEY_ID; const secret = process.env.RAZORPAY_KEY_SECRET; if (!key || !secret) throw new Error("PAYMENT_GATEWAY_NOT_CONFIGURED"); const response = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(paymentId)}`, { headers: { Authorization: `Basic ${Buffer.from(`${key}:${secret}`).toString("base64")}` } }); if (!response.ok) throw new Error(`RAZORPAY_PAYMENT_FETCH_FAILED:${response.status}`); return ((await response.json()) as { status: string }).status; }
  verifyPayment(input: { serverOrderId: string; paymentId: string; signature: string }) { const secret = process.env.RAZORPAY_KEY_SECRET; return Boolean(secret && verifyRazorpayPaymentSignature(input.serverOrderId, input.paymentId, input.signature, secret)); }
  verifyWebhook(rawBody: string, signature: string) { const secret = process.env.RAZORPAY_WEBHOOK_SECRET; return Boolean(secret && verifyRazorpayWebhookSignature(rawBody, signature, secret)); }
}
export const paymentGateway = new RazorpayPaymentGateway();
