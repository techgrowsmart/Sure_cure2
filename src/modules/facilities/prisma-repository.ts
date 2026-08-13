import "server-only";
import { prisma } from "@/lib/db/prisma";
import type { OrganizationType } from "@/generated/prisma/enums";
import type { DemoHospital } from "@/data/demo/hospitals";

const typeMap = { HOSPITAL: "hospital", CLINIC: "clinic", LAB: "laboratory", DIAGNOSTIC_CENTRE: "diagnostic-center", PHARMACY: "pharmacy", BLOOD_BANK: "blood-bank" } as const;
export async function listFacilities(types: OrganizationType[], take = 60, skip = 0): Promise<DemoHospital[]> {
  const rows = await prisma.organization.findMany({ where: { type: { in: types } }, take: Math.min(take, 100), skip, orderBy: [{ verified: "desc" }, { name: "asc" }], include: { departments: true, reviews: { select: { rating: true } } } });
  return rows.map((row) => { const reviewCount = row.reviews.length; const rating = reviewCount ? row.reviews.reduce((sum, review) => sum + review.rating, 0) / reviewCount : 0; return { id: row.id, name: row.name, type: typeMap[row.type as keyof typeof typeMap] ?? "clinic", image: row.coverUrl, gallery: row.galleryUrls, rating: Number(rating.toFixed(1)), reviewCount, location: `${row.locality}, ${row.city}`, address: row.address, city: row.city, specialties: row.departments.map((department) => department.name), departmentIds: row.departments.map((department) => department.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")), emergencyAvailable: row.open24Hours && row.services.some((service) => /emergency/i.test(service)), open24Hours: row.open24Hours, phone: row.phone, verified: row.verified, services: row.services, description: row.about, mapQuery: `${row.name}, ${row.address}`, sourceLabel: "SureCure canonical profile", latitude: row.latitude, longitude: row.longitude, dataOrigin: "synthetic-demo", whatsappContact: row.whatsappEnabled && row.whatsappNumber ? { whatsappNumber: row.whatsappNumber, whatsappVerified: row.verified, whatsappBusiness: true, patientContactEnabled: true } : undefined }; });
}
