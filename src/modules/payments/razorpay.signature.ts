import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
function equal(expected: string, received: string) { return expected.length === received.length && timingSafeEqual(Buffer.from(expected), Buffer.from(received)); }
export function verifyRazorpayPaymentSignature(orderId: string, paymentId: string, signature: string, secret: string) { return equal(createHmac("sha256", secret).update(`${orderId}|${paymentId}`).digest("hex"), signature); }
export function verifyRazorpayWebhookSignature(rawBody: string, signature: string, secret: string) { return equal(createHmac("sha256", secret).update(rawBody).digest("hex"), signature); }
