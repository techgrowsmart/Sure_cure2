import { NextResponse } from "next/server";
import { getWorkspaceIdentity } from "@/modules/spotlight/server-auth";
import { getThoughtFeedFromDatabase, resolveDatabaseUserId } from "@/modules/thoughts/prisma-repository";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const identity = await getWorkspaceIdentity();
  const userId = await resolveDatabaseUserId(identity);
  const view = searchParams.get("view") as "for-you" | "following" | "saved" | null;
  const topic = searchParams.get("topic")?.trim() || undefined;
  const query = searchParams.get("q")?.trim() || undefined;
  const limit = Math.min(Math.max(Number.parseInt(searchParams.get("limit") ?? "20", 10) || 20, 1), 50);
  const offset = Math.max(Number.parseInt(searchParams.get("offset") ?? "0", 10) || 0, 0);
  const result = await getThoughtFeedFromDatabase({ view: view ?? "for-you", topic, query, offset, limit, userId });
  return NextResponse.json(result, { headers: { "Cache-Control": "no-store" } });
}
