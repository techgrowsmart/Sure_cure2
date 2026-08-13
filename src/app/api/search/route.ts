import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = url.searchParams.get("q")?.trim().slice(0, 100) ?? "";
  const kind = url.searchParams.get("kind")?.trim() ?? "all";
  if (query.length < 2) return NextResponse.json({ items: [] });
  // Mock implementation - return empty results
  return NextResponse.json({ items: [] }, { headers: { "Cache-Control": "no-store" } });
}
