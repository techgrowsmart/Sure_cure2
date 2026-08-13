import type { PromoterEntityType, SpotlightPlacement } from "./domain";
const thoughts: SpotlightPlacement[] = ["THOUGHTS_LEFT_RAIL", "THOUGHTS_RIGHT_RAIL", "THOUGHTS_INLINE", "EXPLORE_NEARBY"];
export const ENTITY_PLACEMENTS: Record<PromoterEntityType, SpotlightPlacement[]> = {
  DOCTOR: [...thoughts, "PATIENT_HOME_DOCTOR", "DOCTOR_DIRECTORY"], VETERINARIAN: [...thoughts, "PATIENT_HOME_VET", "VETERINARY_DIRECTORY"],
  HOSPITAL: [...thoughts, "PATIENT_HOME_HOSPITAL", "HOSPITAL_DIRECTORY"], CLINIC: [...thoughts, "PATIENT_HOME_HOSPITAL", "HOSPITAL_DIRECTORY"],
  LAB: [...thoughts, "PATIENT_HOME_LAB", "LAB_DIRECTORY"], DIAGNOSTIC_CENTRE: [...thoughts, "PATIENT_HOME_LAB", "LAB_DIRECTORY"],
  PHARMACY: [...thoughts, "PATIENT_HOME_PHARMACY"], BLOOD_BANK: [...thoughts, "PATIENT_HOME_BLOOD_BANK", "BLOOD_BANK_DIRECTORY"],
  PET_CARE: [...thoughts, "PATIENT_HOME_VET", "VETERINARY_DIRECTORY"], AMBULANCE_PROVIDER: [...thoughts, "PATIENT_HOME_AMBULANCE"],
  HEALTHCARE_VENDOR: [...thoughts], MEDICAL_REPRESENTATIVE: ["THOUGHTS_LEFT_RAIL", "THOUGHTS_RIGHT_RAIL", "MEDICAL_REP_PROFESSIONAL"],
};
export function placementAllowed(type: PromoterEntityType, placement: SpotlightPlacement) { return ENTITY_PLACEMENTS[type].includes(placement); }
