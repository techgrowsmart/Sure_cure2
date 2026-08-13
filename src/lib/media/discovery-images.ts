export type DiscoveryMediaType =
  | "doctor"
  | "veterinarian"
  | "veterinary-clinic"
  | "hospital"
  | "clinic"
  | "laboratory"
  | "diagnostic-center"
  | "pharmacy"
  | "blood-bank"
  | "pet-shop"
  | "pet-grooming"
  | "pet-pharmacy"
  | "pet-service"
  | "ambulance-provider";

export type DiscoveryImageOrigin =
  | "local-demo"
  | "authorized-business"
  | "cached-authorized"
  | "google-places"
  | "illustrative-fallback"
  | "fallback";

export interface DiscoveryImageInput {
  id?: string;
  entityType: DiscoveryMediaType | string;
  localImage?: string;
  cachedExternalImage?: string;
  googlePlacesPhoto?: string;
}

export interface ResolvedDiscoveryImage {
  src: string;
  fallbackSrc: string;
  origin: DiscoveryImageOrigin;
}

const ENTITY_IMAGES: Record<string, string> = {
  "sil-vet-001": "/demo/veterinary/vet-doctor-01.png",
  "sil-vet-002": "/demo/veterinary/vet-doctor-02.png",
  "sil-vet-003": "/demo/veterinary/veterinary-clinic-01.png",
  "sil-vet-004": "/demo/veterinary/vet-doctor-03.png",
  "sil-pet-001": "/demo/pet-care/pet-shop-01.png",
  "sil-pet-002": "/demo/pet-care/pet-shop-02.png",
  "sil-pet-003": "/demo/pet-care/pet-pharmacy-01.png",
  "sil-pet-004": "/demo/pet-care/pet-grooming-01.png",
  "sil-pet-005": "/demo/pet-care/pet-shop-02.png",
};

const TYPE_FALLBACKS: Record<string, string> = {
  doctor: "/demo/avatars/doctors/amit-verma.jpg",
  veterinarian: "/demo/fallback/veterinarian.png",
  "veterinary-clinic": "/demo/fallback/veterinary-clinic.png",
  hospital: "/demo/fallback/hospital.jpg",
  clinic: "/demo/fallback/hospital.jpg",
  laboratory: "/demo/fallback/diagnostic-centre.jpg",
  "diagnostic-center": "/demo/fallback/diagnostic-centre.jpg",
  pharmacy: "/demo/fallback/pharmacy.png",
  "blood-bank": "/demo/fallback/blood-bank.png",
  "pet-shop": "/demo/fallback/pet-shop.png",
  "pet-grooming": "/demo/pet-care/pet-grooming-01.png",
  "pet-pharmacy": "/demo/fallback/pharmacy.png",
  "pet-service": "/demo/fallback/pet-care.png",
  "ambulance-provider": "/demo/ambulance/metro-emergency.jpg",
};

export const VET_FALLBACK_IMAGES = [
  "/demo/veterinary/providers/vet-professional-01.png",
  "/demo/veterinary/providers/vet-professional-02.png",
  "/demo/veterinary/providers/vet-professional-03.png",
  "/demo/veterinary/providers/vet-professional-04.png",
  "/demo/veterinary/providers/vet-professional-05.png",
  "/demo/veterinary/providers/vet-professional-06.jpg",
  "/demo/veterinary/providers/vet-professional-07.jpg",
  "/demo/veterinary/providers/vet-professional-08.jpg",
] as const;

function stableIndex(value: string, length: number) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) % length;
}

export function resolveVetProviderImage(input: DiscoveryImageInput): ResolvedDiscoveryImage {
  const fallbackSrc = fallbackFor("veterinarian");
  if (input.localImage) return { src: input.localImage, fallbackSrc, origin: "authorized-business" };
  if (input.cachedExternalImage) return { src: input.cachedExternalImage, fallbackSrc, origin: "cached-authorized" };
  if (input.googlePlacesPhoto) return { src: input.googlePlacesPhoto, fallbackSrc, origin: "google-places" };
  return {
    src: VET_FALLBACK_IMAGES[stableIndex(input.id ?? "veterinarian", VET_FALLBACK_IMAGES.length)],
    fallbackSrc,
    origin: "illustrative-fallback",
  };
}

function fallbackFor(entityType: string) {
  return TYPE_FALLBACKS[entityType] ?? "/demo/fallback/hospital.jpg";
}

export function resolveDiscoveryImage(input: DiscoveryImageInput): ResolvedDiscoveryImage {
  const fallbackSrc = fallbackFor(input.entityType);
  if (input.localImage) return { src: input.localImage, fallbackSrc, origin: "local-demo" };
  if (input.cachedExternalImage) return { src: input.cachedExternalImage, fallbackSrc, origin: "cached-authorized" };
  if (input.googlePlacesPhoto) return { src: input.googlePlacesPhoto, fallbackSrc, origin: "google-places" };
  const illustrative = input.id ? ENTITY_IMAGES[input.id] : undefined;
  if (illustrative) return { src: illustrative, fallbackSrc, origin: "illustrative-fallback" };
  return { src: fallbackSrc, fallbackSrc, origin: "fallback" };
}

export function resolveProviderImage(input: Omit<DiscoveryImageInput, "entityType"> & { entityType?: "doctor" | "veterinarian" }) {
  return resolveDiscoveryImage({ ...input, entityType: input.entityType ?? "doctor" });
}

export function getFallbackForEntityType(entityType: string) {
  return fallbackFor(entityType);
}
