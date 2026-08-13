import { NextResponse } from "next/server";
import { assertSameOrigin } from "@/modules/spotlight/http";
import { revokeCurrentSession } from "@/modules/auth/server";
export async function POST(request: Request) { assertSameOrigin(request); await revokeCurrentSession(); return NextResponse.json({ loggedOut: true }); }
