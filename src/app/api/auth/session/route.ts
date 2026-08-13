import { NextResponse } from "next/server";
import { getSessionUser, publicSession } from "@/modules/auth/server";
export async function GET() { const value = await getSessionUser(); return value ? NextResponse.json({ session: publicSession(value.user) }, { headers: { "Cache-Control": "no-store" } }) : NextResponse.json({ session: null }, { status: 401, headers: { "Cache-Control": "no-store" } }); }
