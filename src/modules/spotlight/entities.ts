import { getProviderById } from "@/lib/providers/resolver";
import type { PromoterEntityType } from "./domain";

export interface PromotableEntityProjection { id: string; type: PromoterEntityType; name: string; category: string; image?: string; location: string; verified: boolean; published: boolean; active: boolean; suspended: boolean; profileHref: string; }

function mapType(value: string): PromoterEntityType {
  if (value === "doctor") return "DOCTOR";
  if (value === "veterinarian") return "VETERINARIAN";
  if (value.includes("blood")) return "BLOOD_BANK";
  if (value.includes("pharmacy")) return "PHARMACY";
  if (value.includes("lab")) return "LAB";
  if (value.includes("diagnostic")) return "DIAGNOSTIC_CENTRE";
  if (value.includes("clinic")) return "CLINIC";
  if (value.includes("hospital")) return "HOSPITAL";
  if (value.startsWith("pet-")) return "PET_CARE";
  return "HEALTHCARE_VENDOR";
}

export function getPromotableEntity(id: string): PromotableEntityProjection | null {
  const provider = getProviderById(id);
  if (provider) {
    const type = mapType(provider.entityType);
    return { id: provider.id, type, name: provider.name, category: provider.specialty ?? provider.entityType.replace(/-/g, " "), image: provider.image, location: provider.address.full ?? [provider.address.area, provider.address.city, provider.address.state].filter(Boolean).join(", "), verified: Boolean(provider.verified), published: true, active: true, suspended: false, profileHref: `/providers/${provider.id}` };
  }
  if (id === "ambulance-metro-emergency") return { id, type: "AMBULANCE_PROVIDER", name: "Metro Emergency Services", category: "Emergency Transport Provider", location: "Siliguri, West Bengal", verified: true, published: true, active: true, suspended: false, profileHref: "/patient/nearby" };
  if (id === "medical-rep-alex-morgan") return { id, type: "MEDICAL_REPRESENTATIVE", name: "Alex Morgan", category: "Medical Representative", location: "Siliguri, West Bengal", verified: true, published: true, active: true, suspended: false, profileHref: "/providers/medical-rep-alex-morgan" };
  return null;
}

export function entityCanBePromoted(entity: PromotableEntityProjection | null) {
  return Boolean(entity?.verified && entity.published && entity.active && !entity.suspended && entity.name);
}

export async function getPromotableEntityFromDatabase(id: string): Promise<PromotableEntityProjection | null> {
  // Database functionality removed - use mock implementation
  return getPromotableEntity(id);
}
