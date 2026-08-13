/* eslint-disable @typescript-eslint/no-empty-object-type */
/**
 * SureCure medical taxonomy types.
 * Source: SURECURE_MEDICAL_CATEGORIES
 * Version: 2026-07-12
 *
 * Do not add ad-hoc medical category labels in UI components.
 * Extend the canonical taxonomy instead.
 */

export interface MedicalCategory {
  id: string;
  label: string;
  description?: string;
  searchTerms?: string[];
  synonyms?: string[];
}

export interface MedicalCategoryGroup {
  id: string;
  label: string;
  description?: string;
  categories: readonly MedicalCategory[];
}

export interface DoctorSpecialty extends MedicalCategory {
  systemId: string;
  groupId: string;
}

export interface HospitalType extends MedicalCategory {}

export interface HospitalOwnershipType extends MedicalCategory {}

export interface HospitalCapacityType extends MedicalCategory {
  minBeds?: number;
  maxBeds?: number;
}

export interface HospitalCareLevelType extends MedicalCategory {}

export interface HospitalDepartment extends MedicalCategory {}

export interface LabSpecialization extends MedicalCategory {}

export interface DiagnosticImagingType extends MedicalCategory {}

export interface SpecializedDiagnosticType extends MedicalCategory {}

export interface DiagnosticFacilityType extends MedicalCategory {}

export interface AlliedHealthProfession extends MedicalCategory {}

export interface VeterinaryAnimalType extends MedicalCategory {}

export interface VeterinarySpecialty extends MedicalCategory {}

export interface VeterinaryServiceType extends MedicalCategory {}

export interface PetCareBusinessType extends MedicalCategory {}

export interface PetCareServiceFilter extends MedicalCategory {}

export interface BloodBankType extends MedicalCategory {}

export interface BloodBankService extends MedicalCategory {}

export type MedicalSystem =
  | "allopathic"
  | "ayurvedic"
  | "homeopathic"
  | "unani"
  | "siddha"
  | "yoga-naturopathy"
  | "sowa-rigpa"
  | "veterinary"
  | "allied-health";

export interface MedicalSystemDefinition {
  id: MedicalSystem;
  label: string;
  description?: string;
  groups: readonly MedicalCategoryGroup[];
}

export interface DiscoveryCategory extends MedicalCategory {
  iconFamily?: string;
  route?: string;
}

export interface SearchableCategoryEntry {
  id: string;
  label: string;
  description?: string;
  namespace: string;
  namespaceLabel: string;
  breadcrumb: string[];
  searchTerms: string[];
  synonyms: string[];
}
