import { demoData } from "@/data/demo";
import { slugify } from "@/lib/routes/providers";

type EntityType =
  | "doctor"
  | "veterinarian"
  | "hospital"
  | "clinic"
  | "laboratory"
  | "diagnostic-center"
  | "pharmacy"
  | "blood-bank"
  | "pet-care"
  | "pet-shop"
  | "pet-service"
  | "ambulance";

interface EntityEntry {
  id: string;
  slug: string;
  type: EntityType;
  raw: Record<string, unknown>;
}

const ID_INDEX = new Map<string, EntityEntry>();
const SLUG_INDEX = new Map<string, EntityEntry>();
const MANAGER_EMAIL_INDEX: Record<string, string> = {
  "admin@citycare.test": "neotia-getwel-siliguri",
  "ops@metroemergency.test": "metro-emergency",
  "sarah.jenkins@surecure.test": "dr-sarah-jenkins",
};

function addEntry(raw: Record<string, unknown>, type: EntityType, idField = "id") {
  const id = String(raw[idField] ?? "");
  if (!id) return;
  const name = String(raw.name ?? "");
  const slug = slugify(name) || id;
  const entry: EntityEntry = { id, slug, type, raw };
  ID_INDEX.set(id, entry);
  SLUG_INDEX.set(slug, entry);
  SLUG_INDEX.set(encodeURIComponent(slug), entry);
  SLUG_INDEX.set(decodeURIComponent(slug), entry);
  SLUG_INDEX.set(id, entry);
}

function seed() {
  if (ID_INDEX.size > 0) return;

  for (const doctor of demoData.doctors) {
    addEntry(doctor as unknown as Record<string, unknown>, "doctor");
  }
  for (const vet of demoData.veterinary) {
    addEntry(vet as unknown as Record<string, unknown>, "veterinarian");
  }
  for (const hospital of demoData.hospitals) {
    addEntry(hospital as unknown as Record<string, unknown>, hospital.type as EntityType);
  }
  for (const blood of demoData.bloodBanks) {
    addEntry(blood as unknown as Record<string, unknown>, "blood-bank");
  }
  for (const pharmacy of demoData.pharmacies) {
    addEntry(pharmacy as unknown as Record<string, unknown>, pharmacy.typeId as EntityType);
  }
  for (const pet of demoData.petCare) {
    addEntry(pet as unknown as Record<string, unknown>, pet.type as EntityType);
  }
}

export function getEntityEntry(idOrSlug: string): EntityEntry | undefined {
  seed();
  const decoded = decodeURIComponent(idOrSlug);
  return ID_INDEX.get(decoded) ?? SLUG_INDEX.get(decoded) ?? SLUG_INDEX.get(encodeURIComponent(decoded));
}

export function getEntityRaw(idOrSlug: string): Record<string, unknown> | undefined {
  return getEntityEntry(idOrSlug)?.raw;
}

export function getEntityType(idOrSlug: string): EntityType | undefined {
  return getEntityEntry(idOrSlug)?.type;
}

export function getManagedEntityIdByEmail(email?: string | null): string | undefined {
  seed();
  return email ? MANAGER_EMAIL_INDEX[email] : undefined;
}

export function updateEntity(idOrSlug: string, patch: Partial<Record<string, unknown>>): Record<string, unknown> | null {
  const entry = getEntityEntry(idOrSlug);
  if (!entry) return null;
  Object.assign(entry.raw, patch);
  return entry.raw;
}


