import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";

async function load(userId: string) {
  return prisma.user.findFirst({ where: { id: userId, role: "MEDICAL_REPRESENTATIVE" }, include: { professional: true, memberships: { include: { organization: true } } } });
}

function view(record: NonNullable<Awaited<ReturnType<typeof load>>>) {
  const profile = record.professional;
  const company = record.memberships.find((membership) => membership.organization.type === "MEDREP_COMPANY")?.organization;
  return { id: profile?.id ?? record.id, name: record.displayName, email: record.email, professionalTitle: profile?.title ?? "Medical Representative", company: company?.name ?? "Independent", therapyAreas: profile?.specialties ?? [], productSpecialties: [], territory: company?.district ?? record.city, city: record.city, state: record.state, country: "India", experienceYears: profile?.experienceYears ?? 0, businessEmail: record.email, businessPhone: record.phone ?? "", publicWhatsApp: profile?.whatsappNumber ?? undefined, publicWhatsAppEnabled: profile?.whatsappEnabled ?? false, bio: profile?.bio ?? "", languages: profile?.languages ?? [], businessAddress: company?.address, latitude: profile?.latitude, longitude: profile?.longitude, image: record.avatarUrl ?? undefined, coverImage: company?.coverUrl, verified: profile?.verified ?? false };
}

export async function GET() {
  const { user } = await requireSessionUser();
  const record = await load(user.id);
  return record ? NextResponse.json(view(record), { headers: { "Cache-Control": "no-store" } }) : NextResponse.json({ error: "Medical representative profile not found." }, { status: 404 });
}

export async function PATCH(request: Request) {
  assertSameOrigin(request);
  const { user } = await requireSessionUser();
  const current = await load(user.id);
  if (!current?.professional) return NextResponse.json({ error: "Medical representative profile not found." }, { status: 404 });
  const body = await request.json() as Record<string, unknown>;
  const text = (key: string, maximum: number) => typeof body[key] === "string" ? body[key].trim().slice(0, maximum) : undefined;
  const list = (key: string) => Array.isArray(body[key]) ? (body[key] as unknown[]).filter((item): item is string => typeof item === "string").map((item) => item.trim()).filter(Boolean).slice(0, 20) : undefined;
  await prisma.$transaction([
    prisma.user.update({ where: { id: user.id }, data: { displayName: text("name", 120), phone: text("businessPhone", 30), city: text("city", 80), state: text("state", 80) } }),
    prisma.professionalProfile.update({ where: { id: current.professional.id }, data: { title: text("professionalTitle", 120), bio: text("bio", 3000), specialties: list("therapyAreas"), languages: list("languages"), whatsappEnabled: typeof body.publicWhatsAppEnabled === "boolean" ? body.publicWhatsAppEnabled : undefined, whatsappNumber: text("publicWhatsApp", 30) } }),
  ]);
  return NextResponse.json(view((await load(user.id))!), { headers: { "Cache-Control": "no-store" } });
}
