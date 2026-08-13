import type { SpotlightPlan } from "./domain";

const common = ["THOUGHTS_LEFT_RAIL", "THOUGHTS_RIGHT_RAIL", "THOUGHTS_INLINE", "EXPLORE_NEARBY"] as const;
export const SPOTLIGHT_PLANS: readonly SpotlightPlan[] = [
  { id: "spotlight-local-pulse", code: "SPOTLIGHT_STARTER", name: "Local Pulse", amountPaise: 10000, currency: "INR", durationHours: 24, allowedGeoLevels: ["CITY"], allowedPlacements: [...common, "DOCTOR_DIRECTORY", "HOSPITAL_DIRECTORY", "LAB_DIRECTORY", "VETERINARY_DIRECTORY", "BLOOD_BANK_DIRECTORY"], rankingWeight: 1, active: true },
  { id: "spotlight-city-focus", code: "SPOTLIGHT_PLUS", name: "City Focus", amountPaise: 20000, currency: "INR", durationHours: 72, allowedGeoLevels: ["CITY", "DISTRICT"], allowedPlacements: [...common, "PATIENT_HOME_DOCTOR", "PATIENT_HOME_HOSPITAL", "PATIENT_HOME_LAB", "PATIENT_HOME_BLOOD_BANK", "PATIENT_HOME_VET", "PATIENT_HOME_PHARMACY", "DOCTOR_DIRECTORY", "HOSPITAL_DIRECTORY", "LAB_DIRECTORY", "VETERINARY_DIRECTORY", "BLOOD_BANK_DIRECTORY"], rankingWeight: 1.6, active: true },
  { id: "spotlight-priority-reach", code: "SPOTLIGHT_PRO", name: "Priority Reach", amountPaise: 30000, currency: "INR", durationHours: 168, allowedGeoLevels: ["CITY", "DISTRICT", "STATE"], allowedPlacements: [...common, "PATIENT_HOME_DOCTOR", "PATIENT_HOME_HOSPITAL", "PATIENT_HOME_LAB", "PATIENT_HOME_BLOOD_BANK", "PATIENT_HOME_VET", "PATIENT_HOME_PHARMACY", "PATIENT_HOME_AMBULANCE", "DOCTOR_DIRECTORY", "HOSPITAL_DIRECTORY", "LAB_DIRECTORY", "VETERINARY_DIRECTORY", "BLOOD_BANK_DIRECTORY", "MEDICAL_REP_PROFESSIONAL"], rankingWeight: 2.3, active: true },
] as const;
export function getSpotlightPlan(planId: string) { return SPOTLIGHT_PLANS.find(plan => plan.id === planId && plan.active); }
