import { NextResponse } from "next/server";
import { assertSameOrigin } from "@/modules/spotlight/http";
import { requireSessionUser, revokeAllSessions } from "@/modules/auth/server";
export async function POST(request: Request) { assertSameOrigin(request); const { user } = await requireSessionUser(); await revokeAllSessions(user.id); return NextResponse.json({ loggedOut: true }); }
