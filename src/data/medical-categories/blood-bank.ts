import type { MedicalCategory } from "./types";

/**
 * SureCure Platform Extension.
 * This taxonomy is not defined in SURECURE_MEDICAL_CATEGORIES v2026-07-12.
 */

export const bloodBankTypes: readonly MedicalCategory[] = [
  { id: "independent-blood-bank", label: "Independent Blood Bank", description: "Standalone blood bank facility" },
  { id: "hospital-blood-bank", label: "Hospital Blood Bank", description: "Blood bank inside a hospital" },
  { id: "blood-donation-centre", label: "Blood Donation Centre", description: "Donation collection and screening centre" },
  { id: "regional-blood-centre", label: "Regional Blood Centre", description: "Large regional transfusion centre" },
] as const;

export const bloodBankServices: readonly MedicalCategory[] = [
  { id: "blood-donation", label: "Blood Donation", description: "Whole blood donation" },
  { id: "blood-component-availability", label: "Blood Component Availability", description: "Packed red cells, plasma, platelets" },
  { id: "emergency-blood-support", label: "Emergency Blood Support", description: "Urgent blood issue for trauma/surgery" },
  { id: "component-separation", label: "Component Separation", description: "Processing whole blood into components" },
  { id: "platelet-support", label: "Platelet Support", description: "Platelet concentrate and apheresis" },
  { id: "plasma-support", label: "Plasma Support", description: "Fresh frozen plasma and cryoprecipitate" },
] as const;
