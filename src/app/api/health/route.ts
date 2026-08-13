import { NextResponse } from "next/server";
import { publicRuntimeInfo } from "@/lib/env";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({ status: "ok", ...publicRuntimeInfo(), timestamp: new Date().toISOString() }, {
    headers: { "Cache-Control": "no-store" },
  });
}
