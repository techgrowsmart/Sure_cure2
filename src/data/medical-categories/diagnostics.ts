import type { LabSpecialization, DiagnosticImagingType, SpecializedDiagnosticType, DiagnosticFacilityType } from "./types";

export const labSpecializations: readonly LabSpecialization[] = [
  { id: "clinical-biochemistry-lab", label: "Clinical Biochemistry Lab", description: "Blood sugar, liver function, kidney function, lipid profile, thyroid" },
  { id: "hematology-lab", label: "Hematology Lab", description: "CBC, blood grouping, clotting studies, ESR" },
  { id: "microbiology-lab", label: "Microbiology Lab", description: "Culture & sensitivity, TB testing, COVID testing" },
  { id: "histopathology-lab", label: "Histopathology Lab", description: "Biopsy analysis, cancer diagnosis" },
  { id: "cytopathology-lab", label: "Cytopathology Lab", description: "Pap smear, FNAC, fine needle aspiration" },
  { id: "clinical-pathology-lab", label: "Clinical Pathology Lab", description: "Urine analysis, body fluid analysis" },
  { id: "immunology-serology-lab", label: "Immunology/Serology Lab", description: "Allergy testing, autoimmune markers, HIV, Hepatitis" },
  { id: "molecular-biology-dna-lab", label: "Molecular Biology/DNA Lab", description: "Genetic testing, PCR, COVID RT-PCR" },
  { id: "forensic-pathology-lab", label: "Forensic Pathology Lab", description: "Legal/medico-legal testing" },
  { id: "endocrinology-lab", label: "Endocrinology Lab", description: "Hormone testing (insulin, cortisol, reproductive)" },
  { id: "toxicology-lab", label: "Toxicology Lab", description: "Drug testing, poison detection" },
  { id: "immunohematology-lab", label: "Immunohematology Lab", description: "Blood banking, cross-matching" },
] as const;

export const diagnosticImagingTypes: readonly DiagnosticImagingType[] = [
  { id: "x-ray-center", label: "X-Ray Center", description: "Plain radiography" },
  { id: "ultrasound-sonography-center", label: "Ultrasound/Sonography Center", description: "Abdominal, obstetric, doppler" },
  { id: "ct-scan-center", label: "CT Scan Center", description: "Computed tomography" },
  { id: "mri-center", label: "MRI Center", description: "Magnetic resonance imaging" },
  { id: "pet-ct-center", label: "PET-CT Center", description: "Cancer staging, cardiac imaging" },
  { id: "mammography-center", label: "Mammography Center", description: "Breast screening" },
  { id: "dexa-scan-center", label: "DEXA Scan Center", description: "Bone density testing" },
  { id: "angiography-center", label: "Angiography Center", description: "Cardiac & vascular imaging" },
] as const;

export const specializedDiagnosticTypes: readonly SpecializedDiagnosticType[] = [
  { id: "cardiac-diagnostic-center", label: "Cardiac Diagnostic Center", description: "ECG, Echo, TMT, Holter" },
  { id: "pulmonary-function-lab", label: "Pulmonary Function Lab", description: "Spirometry, PFT" },
  { id: "eeg-emg-lab", label: "EEG/EMG Lab", description: "Brain & nerve studies" },
  { id: "sleep-study-center", label: "Sleep Study Center", description: "Polysomnography" },
  { id: "fertility-diagnostic-center", label: "Fertility Diagnostic Center", description: "Semen analysis, hormonal assays" },
  { id: "genetic-testing-center", label: "Genetic Testing Center", description: "DNA analysis, karyotyping" },
  { id: "allergy-testing-center", label: "Allergy Testing Center", description: "IgE levels, patch testing" },
  { id: "diabetes-diagnostic-center", label: "Diabetes Diagnostic Center", description: "HbA1c, glucose tolerance" },
] as const;

export const diagnosticFacilityTypes: readonly DiagnosticFacilityType[] = [
  { id: "standalone-diagnostic-center", label: "Standalone Diagnostic Center" },
  { id: "hospital-based-diagnostic-lab", label: "Hospital-based Diagnostic Lab" },
  { id: "chain-network-lab", label: "Chain/Network Lab" },
  { id: "mobile-diagnostic-van-unit", label: "Mobile Diagnostic Van/Unit" },
  { id: "home-collection-service-provider", label: "Home Collection Service Provider" },
] as const;

export const allDiagnosticCategories: readonly MedicalCategory[] = [
  ...labSpecializations,
  ...diagnosticImagingTypes,
  ...specializedDiagnosticTypes,
  ...diagnosticFacilityTypes,
];

// Import needed here to avoid circular imports
import type { MedicalCategory } from "./types";
