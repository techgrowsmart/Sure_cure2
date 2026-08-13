import { readFileSync, writeFileSync, existsSync } from "fs";
import { join } from "path";
import { demoData } from "@/data/demo";
import { slugify } from "@/lib/routes/providers";

const PERSISTENCE_FILE = join(process.cwd(), ".demo-entities.json");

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
  | "ambulance"
  | "medical-representative";

interface StoredEntity {
  type: EntityType;
  raw: Record<string, unknown>;
}

const MANAGER_EMAIL_INDEX: Record<string, string> = {
  "admin@citycare.test": "neotia-getwel-siliguri",
  "ops@metroemergency.test": "metro-emergency",
  "sarah.jenkins@surecure.test": "dr-sarah-jenkins",
  "alex.morgan@surecure.test": "medrep-alex-morgan",
};

function seedStore(): Record<string, StoredEntity> {
  const store: Record<string, StoredEntity> = {};

  function add(raw: Record<string, unknown>, type: EntityType) {
    const id = String(raw.id ?? "");
    if (!id) return;
    const name = String(raw.name ?? "");
    const slug = slugify(name) || id;
    const entry: StoredEntity = { type, raw };
    store[id] = entry;
    store[slug] = entry;
    store[encodeURIComponent(slug)] = entry;
    store[decodeURIComponent(slug)] = entry;
  }

  for (const doctor of demoData.doctors) add(doctor as unknown as Record<string, unknown>, "doctor");
  for (const vet of demoData.veterinary) add(vet as unknown as Record<string, unknown>, "veterinarian");
  for (const hospital of demoData.hospitals) add(hospital as unknown as Record<string, unknown>, hospital.type as EntityType);
  for (const blood of demoData.bloodBanks) add(blood as unknown as Record<string, unknown>, "blood-bank");
  for (const pharmacy of demoData.pharmacies) add(pharmacy as unknown as Record<string, unknown>, pharmacy.typeId as EntityType);
  for (const pet of demoData.petCare) add(pet as unknown as Record<string, unknown>, pet.type as EntityType);
  add(demoData.medicalRep.profile as unknown as Record<string, unknown>, "medical-representative");

  return store;
}

function loadStore(): Record<string, StoredEntity> {
  if (existsSync(PERSISTENCE_FILE)) {
    return JSON.parse(readFileSync(PERSISTENCE_FILE, "utf-8")) as Record<string, StoredEntity>;
  }
  const store = seedStore();
  writeFileSync(PERSISTENCE_FILE, JSON.stringify(store, null, 2));
  return store;
}

function saveStore(store: Record<string, StoredEntity>) {
  writeFileSync(PERSISTENCE_FILE, JSON.stringify(store, null, 2));
}

function lookup(store: Record<string, StoredEntity>, idOrSlug: string): StoredEntity | undefined {
  const decoded = decodeURIComponent(idOrSlug);
  return store[decoded] ?? store[encodeURIComponent(decoded)];
}

export function getEntityRaw(idOrSlug: string): Record<string, unknown> | undefined {
  return lookup(loadStore(), idOrSlug)?.raw;
}

export function getEntityType(idOrSlug: string): EntityType | undefined {
  return lookup(loadStore(), idOrSlug)?.type;
}

export function getManagedEntityIdByEmail(email?: string | null): string | undefined {
  return email ? MANAGER_EMAIL_INDEX[email] : undefined;
}

export function updateEntity(idOrSlug: string, patch: Record<string, unknown>): Record<string, unknown> | null {
  const store = loadStore();
  const decoded = decodeURIComponent(idOrSlug);
  const entry = store[decoded];
  if (!entry) return null;
  Object.assign(entry.raw, patch);
  saveStore(store);
  return entry.raw;
}

