import { NextResponse } from "next/server";
import { assertSameOrigin } from "@/modules/spotlight/http";
import { createSession, publicSession } from "@/modules/auth/server";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const body = await request.json() as { identifier?: string; password?: string; prototypeUser?: { id: string; fullName: string; email: string; role?: string } };
    const identifier = body.identifier?.trim().toLowerCase();
    if (!identifier || !body.password) return NextResponse.json({ error: "Credentials are required." }, { status: 422 });
    
    // Support prototype user login
    if (body.prototypeUser) {
      const protoUser = body.prototypeUser;
      const user = { 
        id: protoUser.id, 
        role: (protoUser.role?.toUpperCase() || "PATIENT") as "PATIENT" | "DOCTOR" | "VETERINARIAN" | "MEDICAL_REPRESENTATIVE" | "VENDOR_ADMIN" | "AMBULANCE_USER" | "FACILITY_STAFF" | "OTHER_PROFESSIONAL", 
        displayName: protoUser.fullName, 
        email: protoUser.email, 
        avatarUrl: null 
      };
      await createSession(user.id, request);
      
      // Store user info in a cookie for getSessionUser to read
      const cookieStore = await cookies();
      cookieStore.set("sc_user_info", JSON.stringify(user), { 
        httpOnly: true, 
        sameSite: "lax", 
        secure: process.env.NODE_ENV === "production", 
        path: "/",
        maxAge: 14 * 24 * 60 * 60 // 14 days
      });
      
      return NextResponse.json({ session: publicSession(user) });
    }
    
    // Fallback mock login for demo mode
    const mockUser = { id: "demo-user", role: "PATIENT" as const, displayName: "Demo User", email: identifier, avatarUrl: null };
    await createSession(mockUser.id, request);
    return NextResponse.json({ session: publicSession(mockUser) });
  } catch {
    return NextResponse.json({ error: "Sign in failed." }, { status: 400 });
  }
}
