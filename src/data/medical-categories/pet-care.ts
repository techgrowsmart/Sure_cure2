import type { MedicalCategory } from "./types";

/**
 * SureCure Platform Extension.
 * This taxonomy is not defined in SURECURE_MEDICAL_CATEGORIES v2026-07-12.
 */

export const petCareBusinessTypes: readonly MedicalCategory[] = [
  { id: "pet-shop", label: "Pet Shop", description: "Pet food, accessories, care products and related pet supplies" },
  { id: "pet-pharmacy", label: "Pet Pharmacy", description: "Medicines and prescriptions for animals" },
  { id: "pet-grooming", label: "Pet Grooming", description: "Washing, trimming and grooming services" },
  { id: "pet-boarding", label: "Pet Boarding", description: "Short-term and long-term pet boarding" },
  { id: "pet-training", label: "Pet Training", description: "Obedience, behaviour and training services" },
  { id: "pet-diagnostics", label: "Pet Diagnostics", description: "Laboratory and diagnostic tests for animals" },
] as const;

export const petCareServiceFilters: readonly MedicalCategory[] = [
  { id: "pet-food", label: "Pet Food", description: "Food for dogs, cats, birds and small animals" },
  { id: "pet-accessories", label: "Pet Accessories", description: "Leashes, toys, bedding and travel gear" },
  { id: "aquarium-supplies", label: "Aquarium Supplies", description: "Tanks, filters and fish care products" },
  { id: "bird-supplies", label: "Bird Supplies", description: "Cages, feed and bird care products" },
  { id: "small-animal-supplies", label: "Small-Animal Supplies", description: "Supplies for rabbits, hamsters, guinea pigs" },
] as const;
