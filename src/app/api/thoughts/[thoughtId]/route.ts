import { NextResponse } from "next/server";
import { getWorkspaceIdentity } from "@/modules/spotlight/server-auth";
import { getThoughtDetailFromDatabase, resolveDatabaseUserId } from "@/modules/thoughts/prisma-repository";

export const runtime = "nodejs";
export async function GET(_request: Request, { params }: { params: Promise<{ thoughtId: string }> }) { const { thoughtId } = await params; const userId = await resolveDatabaseUserId(await getWorkspaceIdentity()); const result = await getThoughtDetailFromDatabase(thoughtId, userId); if (!result) return NextResponse.json({ error: "Thought not found." }, { status: 404 }); return NextResponse.json(result, { headers: { "Cache-Control": "no-store" } }); }
