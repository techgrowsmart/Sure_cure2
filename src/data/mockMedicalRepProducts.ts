export interface MedicalRepProduct {
  id: string;
  name: string;
  category: string;
  keyUse: string;
  targetSpecialties: string[];
  discussionCount: number;
}

export const mockMedicalRepProducts: MedicalRepProduct[] = [
  {
    id: "mrp-001",
    name: "CardioCare XR",
    category: "Cardiology",
    keyUse: "Cardiovascular health management",
    targetSpecialties: ["Cardiology", "Internal Medicine"],
    discussionCount: 14,
  },
  {
    id: "mrp-002",
    name: "GlucoBalance",
    category: "Diabetes Care",
    keyUse: "Blood glucose regulation",
    targetSpecialties: ["Endocrinology", "General Medicine"],
    discussionCount: 8,
  },
  {
    id: "mrp-003",
    name: "Respira Plus",
    category: "Respiratory Care",
    keyUse: "Respiratory tract support",
    targetSpecialties: ["Pulmonology", "Internal Medicine"],
    discussionCount: 11,
  },
  {
    id: "mrp-004",
    name: "JointEase",
    category: "Pain Management",
    keyUse: "Joint pain relief",
    targetSpecialties: ["Orthopedics", "Rheumatology"],
    discussionCount: 6,
  },
  {
    id: "mrp-005",
    name: "NeuroCalm",
    category: "Neurology",
    keyUse: "Neurological support",
    targetSpecialties: ["Neurology", "Psychiatry"],
    discussionCount: 9,
  },
];
