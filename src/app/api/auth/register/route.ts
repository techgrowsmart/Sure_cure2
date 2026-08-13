import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { assertSameOrigin } from "@/modules/spotlight/http";
import { createSession, publicSession } from "@/modules/auth/server";

type UserRole = "PATIENT" | "DOCTOR" | "VETERINARIAN" | "MEDICAL_REPRESENTATIVE" | "VENDOR_ADMIN" | "AMBULANCE_USER";

const allowed: Set<UserRole> = new Set(["PATIENT", "DOCTOR", "VETERINARIAN", "MEDICAL_REPRESENTATIVE", "VENDOR_ADMIN", "AMBULANCE_USER"]);

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const body = await request.json() as { email?: string; phone?: string; password?: string; displayName?: string; role?: UserRole; city?: string; state?: string };
    const email = body.email?.trim().toLowerCase();
    if (!email || !body.password || body.password.length < 10 || !body.displayName?.trim() || !body.role || !allowed.has(body.role)) {
      return NextResponse.json({ error: "Valid registration details are required." }, { status: 422 });
    }
    
    // Mock registration - create a demo user
    const mockUser = { id: `user-${randomUUID()}`, role: body.role, displayName: body.displayName.trim(), email, avatarUrl: null };
    await createSession(mockUser.id, request);
    return NextResponse.json({ session: publicSession(mockUser) }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Registration failed." }, { status: 400 });
  }
}
