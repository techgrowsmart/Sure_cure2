import { NextResponse } from "next/server";

export function apiError(error: unknown) {
  const code = error instanceof Error ? error.message : "UNKNOWN_ERROR";
  const status = code === "UNAUTHENTICATED" ? 401 : code === "FORBIDDEN" ? 403 : code === "RATE_LIMITED" ? 429 : code.includes("NOT_FOUND") ? 404 : code === "PAYMENT_GATEWAY_NOT_CONFIGURED" ? 503 : 400;
  return NextResponse.json({ error: code }, { status });
}

export function assertSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) throw new Error("INVALID_ORIGIN");
}
