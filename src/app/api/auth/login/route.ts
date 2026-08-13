import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { assertSameOrigin } from "@/modules/spotlight/http";
import { createSession, publicSession, verifyPassword } from "@/modules/auth/server";

export async function POST(request: Request) { try { assertSameOrigin(request); const body = await request.json() as { identifier?: string; password?: string }; const identifier = body.identifier?.trim().toLowerCase(); if (!identifier || !body.password) return NextResponse.json({ error: "Credentials are required." }, { status: 422 }); const user = await prisma.user.findFirst({ where: { OR: [{ email: identifier }, { phone: body.identifier?.trim() }], status: "ACTIVE" } }); if (!user || !verifyPassword(body.password, user.passwordHash)) return NextResponse.json({ error: "Invalid credentials." }, { status: 401 }); await createSession(user.id, request); return NextResponse.json({ session: publicSession(user) }); } catch { return NextResponse.json({ error: "Sign in failed." }, { status: 400 }); } }
