import type { AlliedHealthProfession } from "./types";

export const alliedHealthProfessions: readonly AlliedHealthProfession[] = [
  { id: "physiotherapist", label: "Physiotherapist", description: "Rehabilitation & exercises", searchTerms: ["physio", "physical therapist"] },
  { id: "occupational-therapist", label: "Occupational Therapist", description: "Daily living skills" },
  { id: "speech-therapist", label: "Speech Therapist", description: "Speech & language" },
  { id: "clinical-psychologist", label: "Clinical Psychologist", description: "Mental health therapy" },
  { id: "counseling-psychologist", label: "Counseling Psychologist", description: "Talk therapy" },
  { id: "dietitian-nutritionist", label: "Dietitian/Nutritionist", description: "Food & diet planning" },
  { id: "pharmacist", label: "Pharmacist", description: "Medicine dispensing" },
  { id: "medical-lab-technician", label: "Medical Lab Technician", description: "Lab testing" },
  { id: "radiographer-x-ray-technician", label: "Radiographer/X-Ray Technician", description: "Imaging" },
  { id: "cardiac-technician", label: "Cardiac Technician", description: "Heart monitoring" },
  { id: "optometrist", label: "Optometrist", description: "Vision testing" },
  { id: "audiologist", label: "Audiologist", description: "Hearing" },
  { id: "prosthetist-orthotist", label: "Prosthetist/Orthotist", description: "Artificial limbs" },
  { id: "respiratory-therapist", label: "Respiratory Therapist", description: "Lung care" },
  { id: "emergency-medical-technician", label: "Emergency Medical Technician", description: "Ambulance care" },
  { id: "midwife", label: "Midwife", description: "Maternity care" },
  { id: "dental-hygienist", label: "Dental Hygienist", description: "Teeth cleaning" },
  { id: "social-worker-medical", label: "Social Worker (Medical)", description: "Patient support" },
] as const;
