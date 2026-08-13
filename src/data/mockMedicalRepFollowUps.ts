export interface MedicalRepFollowUp {
  id: string;
  contact: string;
  organization: string;
  reason: string;
  dueDate: string;
  relatedProduct?: string;
  notes?: string;
  status: "due-today" | "upcoming" | "overdue" | "completed";
}

export const mockMedicalRepFollowUps: MedicalRepFollowUp[] = [
  {
    id: "mrf-001",
    contact: "Dr. Sarah Jenkins",
    organization: "City Care Hospital",
    reason: "Follow up about CardioCare XR",
    dueDate: "2024-01-15",
    relatedProduct: "CardioCare XR",
    status: "due-today",
  },
  {
    id: "mrf-002",
    contact: "City Care Pharmacy",
    organization: "City Care Pharmacy",
    reason: "Discuss product availability",
    dueDate: "2024-01-16",
    relatedProduct: "GlucoBalance",
    status: "upcoming",
  },
  {
    id: "mrf-003",
    contact: "Dr. James Chen",
    organization: "Metro Clinic",
    reason: "JointEase feedback collection",
    dueDate: "2024-01-14",
    relatedProduct: "JointEase",
    status: "overdue",
  },
  {
    id: "mrf-004",
    contact: "Metro Diagnostics",
    organization: "Metro Diagnostics",
    reason: "New product introduction",
    dueDate: "2024-01-17",
    relatedProduct: "NeuroCalm",
    status: "upcoming",
  },
  {
    id: "mrf-005",
    contact: "Dr. Ananya Rao",
    organization: "Wellness Centre",
    reason: "GlucoBalance sample delivery",
    dueDate: "2024-01-13",
    relatedProduct: "GlucoBalance",
    status: "completed",
  },
];
