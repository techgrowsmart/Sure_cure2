import "server-only";
import { prisma } from "@/lib/db/prisma";

const typeMap = {
  "blood-banks": ["BLOOD_BANK"],
  pharmacy: ["PHARMACY"],
  "pet-care": ["PET_CARE"],
  ambulance: ["AMBULANCE_PROVIDER"],
} as const;

function address(row: { address: string; locality: string; city: string; state: string }) {
  return { line1: row.address, area: row.locality, city: row.city, state: row.state, country: "India", full: [row.address, row.locality, row.city, row.state].filter(Boolean).join(", ") };
}

function whatsapp(row: { whatsappEnabled: boolean; whatsappNumber: string | null }) {
  return row.whatsappEnabled && row.whatsappNumber ? { whatsappNumber: row.whatsappNumber, whatsappVerified: true, whatsappBusiness: true, patientContactEnabled: true } : undefined;
}

export async function getOrganizationDirectory(kind: keyof typeof typeMap) {
  const rows = await prisma.organization.findMany({
    where: { type: { in: [...typeMap[kind]] } },
    include: { reviews: { select: { rating: true } } },
    orderBy: [{ city: "asc" }, { name: "asc" }],
    take: 100,
  });
  return rows.map((row) => {
    const rating = row.reviews.length ? row.reviews.reduce((sum, review) => sum + review.rating, 0) / row.reviews.length : undefined;
    const common = { id: row.id, slug: row.slug, name: row.name, image: row.logoUrl, coverImage: row.coverUrl, galleryImages: row.galleryUrls, address: address(row), coordinates: { latitude: row.latitude, longitude: row.longitude }, phone: row.phone, open24Hours: row.open24Hours, services: row.services, rating, reviewCount: row.reviews.length, verified: row.verified, dataOrigin: row.dataOrigin === "SEED" ? "synthetic-demo" : "real-local-listing", whatsappContact: whatsapp(row) };
    if (kind === "pharmacy") return { ...common, typeId: "retail-pharmacy", address: common.address.full, city: row.city, mapQuery: `${row.name} ${row.city}`, latitude: row.latitude, longitude: row.longitude };
    if (kind === "pet-care") return { ...common, type: "pet-shop" };
    return { ...common, typeId: "blood-bank", whatsapp: row.whatsappNumber, whatsappEnabled: row.whatsappEnabled };
  });
}

export async function getVeterinaryDirectory() {
  const professionals = await prisma.professionalProfile.findMany({ where: { entityType: "VETERINARIAN", user: { status: "ACTIVE" } }, include: { user: true, reviews: { select: { rating: true } }, affiliations: { include: { organization: true } } }, orderBy: { user: { displayName: "asc" } }, take: 100 });
  const doctors = professionals.map((row) => { const clinic = row.affiliations[0]?.organization; const rating = row.reviews.length ? row.reviews.reduce((sum, review) => sum + review.rating, 0) / row.reviews.length : undefined; return { id: row.id, type: "veterinarian", name: row.user.displayName, image: row.user.avatarUrl, imageOrigin: "authorized-business", bio: row.bio, animalTypeIds: ["dogs", "cats"], specializationIds: row.specialties, serviceTypeIds: clinic?.services ?? ["general-veterinary-care"], clinicName: clinic?.name, address: clinic ? address(clinic) : { city: row.user.city, state: row.user.state, country: "India" }, coordinates: { latitude: row.latitude, longitude: row.longitude }, phone: clinic?.phone ?? row.user.phone, rating, reviewCount: row.reviews.length, open24Hours: clinic?.open24Hours ?? false, emergencyAvailable: clinic?.services.some((service) => service.toLowerCase().includes("emergency")) ?? false, verified: row.verified, dataOrigin: "synthetic-demo", whatsappContact: row.whatsappEnabled && row.whatsappNumber ? { whatsappNumber: row.whatsappNumber, whatsappVerified: true, whatsappBusiness: true, patientContactEnabled: true } : undefined }; });
  const clinics = await prisma.organization.findMany({ where: { type: "VET_CLINIC" }, include: { reviews: { select: { rating: true } } }, orderBy: { name: "asc" } });
  return [...doctors, ...clinics.map((row) => ({ id: row.id, type: "veterinarian", name: row.name, image: row.logoUrl, imageOrigin: "authorized-business", animalTypeIds: ["dogs", "cats"], specializationIds: ["general-veterinary-care"], serviceTypeIds: row.services, clinicName: row.name, address: address(row), coordinates: { latitude: row.latitude, longitude: row.longitude }, phone: row.phone, rating: row.reviews.length ? row.reviews.reduce((sum, review) => sum + review.rating, 0) / row.reviews.length : undefined, reviewCount: row.reviews.length, open24Hours: row.open24Hours, emergencyAvailable: row.services.some((service) => service.toLowerCase().includes("emergency")), verified: row.verified, dataOrigin: "synthetic-demo", whatsappContact: whatsapp(row) }))];
}
