/**
 * SureCure medical taxonomy.
 * Source: SURECURE_MEDICAL_CATEGORIES
 * Version: 2026-07-12
 *
 * Do not add ad-hoc medical category labels in UI components.
 * Extend the canonical taxonomy instead.
 */

import type { DiscoveryCategory } from "./types";

export const MEDICAL_TAXONOMY_VERSION = "2026-07-12";

export const discoveryCategories: readonly DiscoveryCategory[] = [
  { id: "doctors", label: "Doctors", iconFamily: "stethoscope", route: "/patient/doctors" },
  { id: "hospitals", label: "Hospitals", iconFamily: "building", route: "/patient/hospitals" },
  { id: "clinics", label: "Clinics", iconFamily: "clinic", route: "/patient/hospitals" },
  { id: "pathology-labs", label: "Pathology Labs", iconFamily: "flask", route: "/patient/labs" },
  { id: "diagnostic-centres", label: "Diagnostic Centres", iconFamily: "scan", route: "/patient/labs" },
  { id: "pharmacies", label: "Pharmacies", iconFamily: "pill", route: "/patient/pharmacy" },
  { id: "blood-banks", label: "Blood Banks", iconFamily: "droplets", route: "/patient/blood-banks" },
  { id: "ambulance", label: "Ambulance", iconFamily: "ambulance", route: "/patient/nearby" },
  { id: "veterinary", label: "Veterinary", iconFamily: "paw", route: "/patient/veterinary" },
  { id: "pet-care", label: "Pet Care", iconFamily: "paw", route: "/patient/pet-care" },
] as const;

export const discoveryTopLevelIds = discoveryCategories.map(c => c.id);

// Re-export canonical datasets from module files for convenience
export * from "./doctors";
export * from "./hospitals";
export * from "./diagnostics";
export * from "./allied-health";
export * from "./veterinary";
export * from "./pet-care";
export * from "./blood-bank";
