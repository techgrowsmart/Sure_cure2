import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { uploadObject } from "@/lib/media/object-storage";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";
const allowed = new Set(["image/jpeg", "image/png", "image/webp"]);
export async function POST(request: Request) { assertSameOrigin(request); const { user } = await requireSessionUser(); const form = await request.formData(); const file = form.get("file"); if (!(file instanceof File) || !allowed.has(file.type) || file.size > 5 * 1024 * 1024) return NextResponse.json({ error: "A JPEG, PNG, or WEBP image under 5MB is required." }, { status: 422 }); const uploaded = await uploadObject({ namespace: "profiles/avatar", ownerId: user.id, file }); await prisma.user.update({ where: { id: user.id }, data: { avatarUrl: uploaded.url } }); return NextResponse.json({ url: uploaded.url }); }
