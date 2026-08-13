import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireSessionUser } from "@/modules/auth/server";
import { assertSameOrigin } from "@/modules/spotlight/http";

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
}

export async function GET() {
  const { user } = await requireSessionUser();
  if (user.role !== "DOCTOR") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const profile = await prisma.professionalProfile.findUnique({ where: { userId: user.id }, include: { user: true } });
  if (!profile) return NextResponse.json({ error: "Doctor profile not found" }, { status: 404 });
  return NextResponse.json({ profile });
}

export async function PATCH(request: Request) {
  assertSameOrigin(request);
  const { user } = await requireSessionUser();
  if (user.role !== "DOCTOR") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const body = asRecord(await request.json());
  const current = await prisma.professionalProfile.findUnique({ where: { userId: user.id } });
  if (!current) return NextResponse.json({ error: "Doctor profile not found" }, { status: 404 });
  const existingEducation = asRecord(current.education);
  const services = Array.isArray(body.services) ? body.services : existingEducation.services;
  const result = await prisma.$transaction(async (tx) => {
    if (typeof body.displayName === "string" && body.displayName.trim()) {
      await tx.user.update({ where: { id: user.id }, data: { displayName: body.displayName.trim() } });
    }
    return tx.professionalProfile.update({
      where: { userId: user.id },
      data: {
        bio: typeof body.bio === "string" ? body.bio.trim() : undefined,
        title: typeof body.title === "string" && body.title.trim() ? body.title.trim() : undefined,
        languages: Array.isArray(body.languages) ? body.languages.filter((item): item is string => typeof item === "string") : undefined,
        education: { ...existingEducation, services } as never,
      },
      include: { user: true },
    });
  });
  return NextResponse.json({ profile: result });
}
