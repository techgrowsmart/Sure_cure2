import { NextResponse } from "next/server";
import { uploadObject } from "@/lib/media/object-storage";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";
const allowed = new Set(["image/jpeg", "image/png", "image/webp"]);
export async function POST(request: Request) { assertSameOrigin(request); const { user } = await requireSessionUser(); if (user.role !== "DOCTOR") return NextResponse.json({ error: "Only Doctors can publish Thought media." }, { status: 403 }); const form = await request.formData(); const file = form.get("file"); if (!(file instanceof File) || !allowed.has(file.type) || file.size > 8 * 1024 * 1024) return NextResponse.json({ error: "A JPEG, PNG, or WEBP image under 8MB is required." }, { status: 422 }); return NextResponse.json(await uploadObject({ namespace: "thoughts", ownerId: user.id, file })); }
