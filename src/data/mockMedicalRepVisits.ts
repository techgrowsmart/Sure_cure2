export interface MedicalRepVisit {
  id: string;
  professional: string;
  organization: string;
  date: string;
  time: string;
  purpose: string;
  productsDiscussed: string[];
  notes?: string;
  status: "scheduled" | "confirmed" | "completed" | "cancelled";
}

export const mockMedicalRepVisits: MedicalRepVisit[] = [
  {
    id: "mrv-001",
    professional: "Dr. Sarah Jenkins",
    organization: "City Care Hospital",
    date: "2024-01-15",
    time: "10:00 AM",
    purpose: "Product discussion",
    productsDiscussed: ["CardioCare XR"],
    status: "scheduled",
  },
  {
    id: "mrv-002",
    professional: "Dr. James Chen",
    organization: "Metro Clinic",
    date: "2024-01-15",
    time: "12:30 PM",
    purpose: "Follow-up",
    productsDiscussed: ["JointEase"],
    status: "confirmed",
  },
  {
    id: "mrv-003",
    professional: "Dr. Ananya Rao",
    organization: "Wellness Centre",
    date: "2024-01-15",
    time: "03:00 PM",
    purpose: "Product introduction",
    productsDiscussed: ["GlucoBalance"],
    status: "scheduled",
  },
  {
    id: "mrv-004",
    professional: "Dr. Vikram Singh",
    organization: "Children's Hospital",
    date: "2024-01-14",
    time: "11:00 AM",
    purpose: "Product discussion",
    productsDiscussed: ["Respira Plus"],
    status: "completed",
  },
  {
    id: "mrv-005",
    professional: "City Care Pharmacy",
    organization: "City Care Pharmacy",
    date: "2024-01-13",
    time: "02:00 PM",
    purpose: "Inventory discussion",
    productsDiscussed: ["CardioCare XR", "GlucoBalance"],
    status: "completed",
  },
];
