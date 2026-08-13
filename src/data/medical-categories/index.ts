/**
 * SureCure medical taxonomy.
 * Source: SURECURE_MEDICAL_CATEGORIES
 * Version: 2026-07-12
 *
 * Do not add ad-hoc medical category labels in UI components.
 * Extend the canonical taxonomy instead.
 */

import type {
  MedicalCategory,
  MedicalCategoryGroup,
  MedicalSystemDefinition,
  SearchableCategoryEntry,
  MedicalSystem,
} from "./types";

import {
  doctorSystems,
  allopathicDoctors,
  ayurvedicDoctors,
  homeopathicDoctors,
  unaniDoctors,
  siddhaDoctors,
  yogaNaturopathyDoctors,
  sowaRigpaDoctors,
} from "./doctors";

import {
  hospitalTypes,
  hospitalOwnershipTypes,
  hospitalCapacityTypes,
  hospitalCareLevelTypes,
  hospitalDepartments,
} from "./hospitals";

import {
  labSpecializations,
  diagnosticImagingTypes,
  specializedDiagnosticTypes,
  diagnosticFacilityTypes,
} from "./diagnostics";

import { alliedHealthProfessions } from "./allied-health";
import { veterinaryAnimalTypes, veterinarySpecialties, veterinaryServiceTypes } from "./veterinary";
import { petCareBusinessTypes, petCareServiceFilters } from "./pet-care";
import { bloodBankTypes, bloodBankServices } from "./blood-bank";

import { MEDICAL_TAXONOMY_VERSION, discoveryCategories } from "./taxonomy";

export * from "./types";
export {
  MEDICAL_TAXONOMY_VERSION,
  discoveryCategories,
  doctorSystems,
  allopathicDoctors,
  ayurvedicDoctors,
  homeopathicDoctors,
  unaniDoctors,
  siddhaDoctors,
  yogaNaturopathyDoctors,
  sowaRigpaDoctors,
  hospitalTypes,
  hospitalOwnershipTypes,
  hospitalCapacityTypes,
  hospitalCareLevelTypes,
  hospitalDepartments,
  labSpecializations,
  diagnosticImagingTypes,
  specializedDiagnosticTypes,
  diagnosticFacilityTypes,
  alliedHealthProfessions,
  veterinaryAnimalTypes,
  veterinarySpecialties,
  veterinaryServiceTypes,
  petCareBusinessTypes,
  petCareServiceFilters,
  bloodBankTypes,
  bloodBankServices,
};

// Legacy normalization aliases
export const CATEGORY_ALIASES: Record<string, { namespace: string; id: string }> = {
  "Cardiology": { namespace: "doctor.allopathic", id: "cardiology" },
  "cardiology": { namespace: "doctor.allopathic", id: "cardiology" },
  "Heart Specialist": { namespace: "doctor.allopathic", id: "cardiology" },
  "cardiologist": { namespace: "doctor.allopathic", id: "cardiology" },
  "Neurology": { namespace: "doctor.allopathic", id: "neurology" },
  "neurology": { namespace: "doctor.allopathic", id: "neurology" },
  "Orthopedic Surgeon": { namespace: "doctor.allopathic", id: "orthopedic-surgery" },
  "Orthopaedics": { namespace: "hospital.department", id: "orthopedics" },
  "Orthopedics": { namespace: "hospital.department", id: "orthopedics" },
  "orthopedic-surgery": { namespace: "doctor.allopathic", id: "orthopedic-surgery" },
  "Dermatology": { namespace: "doctor.allopathic", id: "dermatology" },
  "dermatology": { namespace: "doctor.allopathic", id: "dermatology" },
  "Pediatrics": { namespace: "doctor.allopathic", id: "pediatric-medicine" },
  "pediatrics": { namespace: "doctor.allopathic", id: "pediatric-medicine" },
  "Pediatric Medicine": { namespace: "doctor.allopathic", id: "pediatric-medicine" },
  "General Physician": { namespace: "doctor.allopathic", id: "general-physician" },
  "general-physician": { namespace: "doctor.allopathic", id: "general-physician" },
  "General Doctor": { namespace: "doctor.allopathic", id: "general-physician" },
  "Gynecology": { namespace: "doctor.allopathic", id: "obstetrics-gynecology" },
  "Obstetrics & Gynecology": { namespace: "doctor.allopathic", id: "obstetrics-gynecology" },
  "obstetrics-gynecology": { namespace: "doctor.allopathic", id: "obstetrics-gynecology" },
  "Psychiatry": { namespace: "doctor.allopathic", id: "psychiatry" },
  "psychiatry": { namespace: "doctor.allopathic", id: "psychiatry" },
  "Ophthalmology": { namespace: "doctor.allopathic", id: "ophthalmology" },
  "ophthalmology": { namespace: "doctor.allopathic", id: "ophthalmology" },
  "Gastroenterology": { namespace: "doctor.allopathic", id: "gastroenterology" },
  "gastroenterology": { namespace: "doctor.allopathic", id: "gastroenterology" },
  "Endocrinology": { namespace: "doctor.allopathic", id: "endocrinology" },
  "endocrinology": { namespace: "doctor.allopathic", id: "endocrinology" },
  "Nephrology": { namespace: "doctor.allopathic", id: "nephrology" },
  "nephrology": { namespace: "doctor.allopathic", id: "nephrology" },
  "Urology": { namespace: "doctor.allopathic", id: "urology" },
  "urology": { namespace: "doctor.allopathic", id: "urology" },
  "ENT Specialist": { namespace: "doctor.allopathic", id: "ent-surgery" },
  "ENT Surgery": { namespace: "doctor.allopathic", id: "ent-surgery" },
  "ent-surgery": { namespace: "doctor.allopathic", id: "ent-surgery" },
  "ENT": { namespace: "doctor.allopathic", id: "ent-surgery" },
  "Physical Therapy": { namespace: "allied-health", id: "physiotherapist" },
  "physiotherapist": { namespace: "allied-health", id: "physiotherapist" },
  "Occupational Therapist": { namespace: "allied-health", id: "occupational-therapist" },
  "Senior Care Specialist": { namespace: "allied-health", id: "physiotherapist" },
  "Home Care Aide": { namespace: "allied-health", id: "emergency-medical-technician" },
};

// Build flat maps
const allDoctorSpecialties = doctorSystems.flatMap(system =>
  system.groups.flatMap(group =>
    group.categories.map(cat => ({
      ...cat,
      systemId: system.id,
      groupId: group.id,
      namespace: `doctor.${system.id}` as const,
    }))
  )
);

function flattenCategories(items: readonly MedicalCategory[], namespace: string, namespaceLabel: string, groupLabels: string[] = []): SearchableCategoryEntry[] {
  return items.map(item => ({
    id: item.id,
    label: item.label,
    description: item.description,
    namespace,
    namespaceLabel,
    breadcrumb: [namespaceLabel, ...groupLabels, item.label],
    searchTerms: item.searchTerms ?? [],
    synonyms: item.synonyms ?? [],
  }));
}

function flattenGroups(groups: readonly MedicalCategoryGroup[], namespace: string, namespaceLabel: string): SearchableCategoryEntry[] {
  return groups.flatMap(group =>
    group.categories.map(cat => ({
      id: cat.id,
      label: cat.label,
      description: cat.description,
      namespace,
      namespaceLabel,
      breadcrumb: [namespaceLabel, group.label, cat.label],
      searchTerms: cat.searchTerms ?? [],
      synonyms: cat.synonyms ?? [],
    }))
  );
}

function flattenSystemDefinitions(systems: readonly MedicalSystemDefinition[], namespaceLabel: string): SearchableCategoryEntry[] {
  return systems.flatMap(system =>
    flattenGroups(system.groups, `doctor.${system.id}`, namespaceLabel)
  );
}

export const searchableTaxonomy: readonly SearchableCategoryEntry[] = [
  ...flattenSystemDefinitions(doctorSystems, "Doctors"),
  ...flattenCategories(hospitalTypes, "hospital.type", "Hospital Type"),
  ...flattenCategories(hospitalOwnershipTypes, "hospital.ownership", "Hospital Ownership"),
  ...flattenCategories(hospitalCapacityTypes, "hospital.capacity", "Hospital Capacity"),
  ...flattenCategories(hospitalCareLevelTypes, "hospital.care-level", "Hospital Care Level"),
  ...flattenCategories(hospitalDepartments, "hospital.department", "Hospital Department"),
  ...flattenCategories(labSpecializations, "lab.specialization", "Lab Specialization"),
  ...flattenCategories(diagnosticImagingTypes, "diagnostic.imaging", "Diagnostic Imaging"),
  ...flattenCategories(specializedDiagnosticTypes, "diagnostic.specialized", "Specialized Diagnostic"),
  ...flattenCategories(diagnosticFacilityTypes, "diagnostic.facility", "Diagnostic Facility Type"),
  ...flattenCategories(alliedHealthProfessions, "allied-health", "Allied Health"),
  ...flattenCategories(veterinaryAnimalTypes, "veterinary.animal", "Veterinary Animal Type"),
  ...flattenCategories(veterinarySpecialties, "veterinary.specialty", "Veterinary Specialty"),
  ...flattenCategories(veterinaryServiceTypes, "veterinary.service", "Veterinary Service Type"),
  ...flattenCategories(petCareBusinessTypes, "pet-care.business", "Pet Care Business"),
  ...flattenCategories(petCareServiceFilters, "pet-care.service", "Pet Care Service"),
  ...flattenCategories(bloodBankTypes, "blood-bank.type", "Blood Bank Type"),
  ...flattenCategories(bloodBankServices, "blood-bank.service", "Blood Bank Service"),
];

// Helpers

export function getDoctorSystems(): { id: MedicalSystem; label: string; description?: string }[] {
  return doctorSystems.map(s => ({ id: s.id, label: s.label, description: s.description }));
}

export function getDoctorSpecialties(systemId?: string): MedicalCategory[] {
  if (!systemId) return allDoctorSpecialties;
  const system = doctorSystems.find(s => s.id === systemId);
  return system?.groups.flatMap(g => g.categories) ?? [];
}

export function getDoctorSpecialtyGroups(systemId?: string): readonly MedicalCategoryGroup[] {
  if (!systemId) return doctorSystems.flatMap(system => system.groups);
  return doctorSystems.find(system => system.id === systemId)?.groups ?? [];
}

export function getHospitalTypes(): readonly MedicalCategory[] { return hospitalTypes; }
export function getHospitalDepartments(): readonly MedicalCategory[] { return hospitalDepartments; }
export function getHospitalOwnershipTypes(): readonly MedicalCategory[] { return hospitalOwnershipTypes; }
export function getHospitalCareLevels(): readonly MedicalCategory[] { return hospitalCareLevelTypes; }
export function getHospitalCapacityTypes(): readonly MedicalCategory[] { return hospitalCapacityTypes; }
export function getLabSpecializations(): readonly MedicalCategory[] { return labSpecializations; }
export function getDiagnosticImagingTypes(): readonly MedicalCategory[] { return diagnosticImagingTypes; }
export function getSpecializedDiagnosticTypes(): readonly MedicalCategory[] { return specializedDiagnosticTypes; }
export function getDiagnosticFacilityTypes(): readonly MedicalCategory[] { return diagnosticFacilityTypes; }
export function getAlliedHealthProfessions(): readonly MedicalCategory[] { return alliedHealthProfessions; }
export function getVeterinaryAnimalTypes(): readonly MedicalCategory[] { return veterinaryAnimalTypes; }
export function getVeterinarySpecialties(): readonly MedicalCategory[] { return veterinarySpecialties; }
export function getVeterinaryServiceTypes(): readonly MedicalCategory[] { return veterinaryServiceTypes; }
export function getPetCareBusinessTypes(): readonly MedicalCategory[] { return petCareBusinessTypes; }
export function getPetCareServiceFilters(): readonly MedicalCategory[] { return petCareServiceFilters; }
export function getBloodBankTypes(): readonly MedicalCategory[] { return bloodBankTypes; }
export function getBloodBankServices(): readonly MedicalCategory[] { return bloodBankServices; }


export function findMedicalCategoryById(id: string, namespace?: string): SearchableCategoryEntry | undefined {
  return searchableTaxonomy.find(e => e.id === id && (!namespace || e.namespace === namespace));
}

export function getCategoryLabel(namespace: string, id: string): string {
  return findMedicalCategoryById(id, namespace)?.label ?? id;
}

export function getDoctorSpecialtyLabel(systemId: string, id: string): string {
  const system = doctorSystems.find(s => s.id === systemId);
  const match = system?.groups.flatMap(g => g.categories).find(c => c.id === id);
  return match?.label ?? id;
}

export function getHospitalDepartmentLabel(id: string): string {
  return hospitalDepartments.find(d => d.id === id)?.label ?? id;
}

export function getDoctorSpecialtyGroupId(systemId: string, specialtyId: string): string | undefined {
  const system = doctorSystems.find(s => s.id === systemId);
  return system?.groups.find(g => g.categories.some(c => c.id === specialtyId))?.id;
}

export function getCanonicalDoctorCategoryId(systemId: string, specialtyId?: string): string {
  if (!specialtyId) return `doctor.${systemId}`;
  const groupId = getDoctorSpecialtyGroupId(systemId, specialtyId) ?? "specialty";
  return `doctor.${systemId}.${groupId}.${specialtyId}`;
}

export function getCategoryBreadcrumb(id: string, namespace?: string): string[] {
  return findMedicalCategoryById(id, namespace)?.breadcrumb ?? [id];
}

export function searchMedicalCategories(query: string): SearchableCategoryEntry[] {
  const normalized = query.toLowerCase().trim();
  if (!normalized) return [];
  return searchableTaxonomy.filter(e =>
    e.id.includes(normalized) ||
    e.label.toLowerCase().includes(normalized) ||
    e.description?.toLowerCase().includes(normalized) ||
    e.searchTerms.some(t => t.toLowerCase().includes(normalized)) ||
    e.synonyms.some(s => s.toLowerCase().includes(normalized))
  );
}

export function normalizeLegacyCategory(value: string): { namespace: string; id: string } | undefined {
  const alias = CATEGORY_ALIASES[value];
  if (alias) return alias;

  const normalized = value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const found = searchableTaxonomy.find(e => e.id === normalized);
  return found ? { namespace: found.namespace, id: found.id } : undefined;
}

export const POPULAR_PATIENT_SPECIALTIES = [
  "general-physician",
  "cardiology",
  "dermatology",
  "pediatric-medicine",
  "orthopedic-surgery",
  "obstetrics-gynecology",
] as const;

export const POPULAR_HOSPITAL_DEPARTMENTS = [
  "cardiology",
  "neurology",
  "orthopedics",
  "pediatrics",
  "obstetrics-gynecology",
  "gastroenterology",
] as const;

export const POPULAR_LAB_SPECIALIZATIONS = [
  "hematology-lab",
  "molecular-biology-dna-lab",
  "clinical-biochemistry-lab",
] as const;

export const POPULAR_DIAGNOSTIC_IMAGING = [
  "mri-center",
  "ct-scan-center",
  "x-ray-center",
  "ultrasound-sonography-center",
] as const;

// Validation

export interface TaxonomyValidationResult {
  ok: boolean;
  duplicateIds: string[];
  missingLabels: SearchableCategoryEntry[];
  invalidBreadcrumbs: SearchableCategoryEntry[];
  unmappedDemoReferences: { record: string; field: string; value: string }[];
}

export function validateTaxonomy(): TaxonomyValidationResult {
  const duplicateIds: string[] = [];
  const seen = new Map<string, string>();
  for (const entry of searchableTaxonomy) {
    if (seen.has(entry.id)) {
      duplicateIds.push(entry.id);
    } else {
      seen.set(entry.id, entry.namespace);
    }
  }

  const missingLabels = searchableTaxonomy.filter(e => !e.label?.trim());
  const invalidBreadcrumbs = searchableTaxonomy.filter(e => e.breadcrumb.length < 1 || e.breadcrumb.some(b => !b));

  return {
    ok: duplicateIds.length === 0 && missingLabels.length === 0 && invalidBreadcrumbs.length === 0,
    duplicateIds,
    missingLabels,
    invalidBreadcrumbs,
    unmappedDemoReferences: [],
  };
}
