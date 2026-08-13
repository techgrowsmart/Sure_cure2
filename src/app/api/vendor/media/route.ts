import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { uploadObject } from "@/lib/media/object-storage";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";

const allowed = new Set(["image/jpeg", "image/png", "image/webp"]);
export async function POST(request: Request) {
  assertSameOrigin(request); const { user } = await requireSessionUser();
  const organization = await prisma.organization.findFirst({ where: { memberships: { some: { userId: user.id, role: { in: ["OWNER", "ADMIN"] } } } } });
  if (!organization) return NextResponse.json({ error: "Not authorized to manage an organization." }, { status: 403 });
  const form = await request.formData(); const field = form.get("field"); const file = form.get("file");
  if (typeof field !== "string" || !(file instanceof File) || !allowed.has(file.type) || file.size > 5 * 1024 * 1024) return NextResponse.json({ error: "A JPEG, PNG, or WEBP image under 5MB is required." }, { status: 422 });
  if (!["logo", "cover", "gallery"].includes(field)) return NextResponse.json({ error: "Invalid media field." }, { status: 422 });
  const uploaded = await uploadObject({ namespace: `organizations/${field}`, ownerId: organization.id, file });
  const updated = await prisma.organization.update({ where: { id: organization.id }, data: field === "logo" ? { logoUrl: uploaded.url } : field === "cover" ? { coverUrl: uploaded.url } : { galleryUrls: { push: uploaded.url } } });
  return NextResponse.json({ entity: { id: updated.id, name: updated.name, description: updated.about, image: updated.logoUrl, coverImage: updated.coverUrl, gallery: updated.galleryUrls, address: updated.address, phone: updated.phone, services: updated.services }, url: uploaded.url });
}
