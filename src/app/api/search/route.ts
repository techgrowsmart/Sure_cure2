import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = url.searchParams.get("q")?.trim().slice(0, 100) ?? "";
  const kind = url.searchParams.get("kind")?.trim() ?? "all";
  if (query.length < 2) return NextResponse.json({ items: [] });
  const [professionals, organizations] = await Promise.all([
    prisma.professionalProfile.findMany({ where: { user: { status: "ACTIVE" }, OR: [{ user: { displayName: { contains: query, mode: "insensitive" } } }, { title: { contains: query, mode: "insensitive" } }, { bio: { contains: query, mode: "insensitive" } }, { specialties: { has: query } }] }, include: { user: true }, take: 30 }),
    prisma.organization.findMany({ where: { OR: [{ name: { contains: query, mode: "insensitive" } }, { about: { contains: query, mode: "insensitive" } }, { city: { contains: query, mode: "insensitive" } }, { locality: { contains: query, mode: "insensitive" } }, { services: { has: query } }] }, take: 40 }),
  ]);
  const professionalItems = professionals.map((row) => ({ id: row.id, name: row.user.displayName, kind: row.entityType === "VETERINARIAN" ? "veterinarian" : "doctor", description: `${row.specialties[0] ?? row.title} · ${row.user.city}`, meta: row.title, image: row.user.avatarUrl, href: `/providers/${row.slug}`, keywords: row.specialties.join(" "), group: row.entityType === "VETERINARIAN" ? "Veterinary" : "Providers" }));
  const kindFor = (type: string) => type === "HOSPITAL" || type === "CLINIC" ? "hospital" : type === "LAB" || type === "DIAGNOSTIC_CENTRE" ? "lab" : type === "BLOOD_BANK" ? "blood-bank" : type === "PHARMACY" ? "pharmacy" : type === "PET_CARE" ? "pet-care" : type === "VET_CLINIC" ? "veterinarian" : type === "AMBULANCE_PROVIDER" ? "ambulance" : "registered-provider";
  const organizationItems = organizations.map((row) => { const itemKind = kindFor(row.type); return { id: row.id, name: row.name, kind: itemKind, description: `${row.locality}, ${row.city}`, meta: row.type.replaceAll("_", " "), image: row.logoUrl, href: `/providers/${row.slug}`, keywords: row.services.join(" "), group: itemKind === "blood-bank" ? "Blood Bank" : itemKind === "pet-care" ? "Pet Care" : itemKind === "veterinarian" ? "Veterinary" : "Facilities" }; });
  const items = [...professionalItems, ...organizationItems].filter((item) => kind === "all" || item.kind === kind).slice(0, 50);
  return NextResponse.json({ items }, { headers: { "Cache-Control": "no-store" } });
}
