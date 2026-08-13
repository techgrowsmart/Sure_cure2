import type { HospitalType, HospitalOwnershipType, HospitalCapacityType, HospitalCareLevelType, HospitalDepartment } from "./types";

export const hospitalTypes: readonly HospitalType[] = [
  { id: "general-hospital", label: "General Hospital", description: "Basic multi-department hospital" },
  { id: "multispecialty-hospital", label: "Multispecialty Hospital", description: "10+ departments under one roof" },
  { id: "super-specialty-hospital", label: "Super-Specialty Hospital", description: "Advanced care (Cardiac, Neuro, Cancer)" },
  { id: "teaching-academic-hospital", label: "Teaching/Academic Hospital", description: "Medical college affiliated" },
  { id: "trauma-center", label: "Trauma Center", description: "Emergency & accident care" },
  { id: "maternity-hospital", label: "Maternity Hospital", description: "OB/GYN focused" },
  { id: "childrens-hospital", label: "Children's Hospital", description: "Pediatric specialized" },
  { id: "psychiatric-hospital", label: "Psychiatric Hospital", description: "Mental health" },
  { id: "rehabilitation-hospital", label: "Rehabilitation Hospital", description: "Post-surgery/injury recovery" },
  { id: "geriatric-hospital", label: "Geriatric Hospital", description: "Elderly care" },
  { id: "cancer-hospital", label: "Cancer Hospital", description: "Oncology focused" },
  { id: "eye-hospital", label: "Eye Hospital", description: "Ophthalmology" },
  { id: "dental-hospital", label: "Dental Hospital", description: "Oral & maxillofacial" },
  { id: "cardiac-hospital", label: "Cardiac Hospital", description: "Heart care" },
  { id: "neuro-hospital", label: "Neuro Hospital", description: "Brain & nerve care" },
  { id: "orthopedic-hospital", label: "Orthopedic Hospital", description: "Bone & joint care" },
  { id: "fertility-ivf-center", label: "Fertility/IVF Center", description: "Reproductive medicine" },
] as const;

export const hospitalOwnershipTypes: readonly HospitalOwnershipType[] = [
  { id: "government-hospital", label: "Government Hospital" },
  { id: "private-hospital", label: "Private Hospital" },
  { id: "charitable-ngo-hospital", label: "Charitable/NGO Hospital" },
  { id: "corporate-hospital-chain", label: "Corporate Hospital Chain" },
  { id: "trust-hospital", label: "Trust Hospital" },
  { id: "military-armed-forces-hospital", label: "Military/Armed Forces Hospital" },
  { id: "railway-hospital", label: "Railway Hospital" },
] as const;

export const hospitalCapacityTypes: readonly HospitalCapacityType[] = [
  { id: "small-nursing-home", label: "Small Nursing Home", minBeds: 1, maxBeds: 30 },
  { id: "medium-hospital", label: "Medium Hospital", minBeds: 30, maxBeds: 100 },
  { id: "large-hospital", label: "Large Hospital", minBeds: 100, maxBeds: 500 },
  { id: "mega-hospital", label: "Mega Hospital", minBeds: 500, maxBeds: undefined },
] as const;

export const hospitalCareLevelTypes: readonly HospitalCareLevelType[] = [
  { id: "phc", label: "Primary Health Centre (PHC)" },
  { id: "chc", label: "Community Health Centre (CHC)" },
  { id: "district-hospital", label: "District Hospital" },
  { id: "sub-divisional-hospital", label: "Sub-Divisional Hospital" },
  { id: "state-level-hospital", label: "State-level Hospital" },
  { id: "central-institute", label: "Central Institute (AIIMS Level)" },
] as const;

export const hospitalDepartments: readonly HospitalDepartment[] = [
  { id: "cardiology", label: "Cardiology" },
  { id: "neurology", label: "Neurology" },
  { id: "oncology", label: "Oncology" },
  { id: "orthopedics", label: "Orthopedics" },
  { id: "pediatrics", label: "Pediatrics" },
  { id: "obstetrics-gynecology", label: "Obstetrics & Gynecology" },
  { id: "general-surgery", label: "General Surgery" },
  { id: "internal-medicine", label: "Internal Medicine" },
  { id: "ent", label: "ENT" },
  { id: "ophthalmology", label: "Ophthalmology" },
  { id: "dermatology", label: "Dermatology" },
  { id: "psychiatry", label: "Psychiatry" },
  { id: "urology", label: "Urology" },
  { id: "nephrology", label: "Nephrology" },
  { id: "gastroenterology", label: "Gastroenterology" },
  { id: "pulmonology", label: "Pulmonology" },
  { id: "endocrinology", label: "Endocrinology" },
  { id: "rheumatology", label: "Rheumatology" },
  { id: "hematology", label: "Hematology" },
  { id: "emergency-medicine", label: "Emergency Medicine" },
  { id: "anesthesiology", label: "Anesthesiology" },
  { id: "radiology", label: "Radiology" },
  { id: "pathology", label: "Pathology" },
  { id: "rehabilitation", label: "Rehabilitation" },
  { id: "dental", label: "Dental" },
  { id: "plastic-surgery", label: "Plastic Surgery" },
  { id: "cardiothoracic-surgery", label: "Cardiothoracic Surgery" },
  { id: "neurosurgery", label: "Neurosurgery" },
  { id: "vascular-surgery", label: "Vascular Surgery" },
  { id: "transplant-surgery", label: "Transplant Surgery" },
  { id: "bariatric-surgery", label: "Bariatric Surgery" },
  { id: "ivf-reproductive-medicine", label: "IVF & Reproductive Medicine" },
] as const;
