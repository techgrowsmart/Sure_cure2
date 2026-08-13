import { NextResponse } from "next/server";
import { publicRuntimeInfo } from "@/lib/env";
import { getRuntimeReadiness } from "@/lib/readiness";

export const dynamic = "force-dynamic";

export async function GET() {
  const runtime = await getRuntimeReadiness();
  return NextResponse.json({ status: runtime.ready ? "ready" : "not-ready", ...publicRuntimeInfo(), checks: runtime.issues }, {
    status: runtime.ready ? 200 : 503,
    headers: { "Cache-Control": "no-store" },
  });
}
