export interface MedicalRepContact {
  id: string;
  name: string;
  type: "doctor" | "hospital" | "clinic" | "pharmacy" | "diagnostic-center";
  specialty?: string;
  organization: string;
  location: string;
  lastVisit: string;
  nextFollowUp?: string;
}

export const mockMedicalRepContacts: MedicalRepContact[] = [
  {
    id: "mrc-001",
    name: "Dr. Sarah Jenkins",
    type: "doctor",
    specialty: "Cardiology",
    organization: "City Care Hospital",
    location: "New York",
    lastVisit: "2024-01-14",
    nextFollowUp: "2024-01-21",
  },
  {
    id: "mrc-002",
    name: "Dr. James Chen",
    type: "doctor",
    specialty: "Physiotherapy",
    organization: "Metro Clinic",
    location: "Brooklyn",
    lastVisit: "2024-01-13",
    nextFollowUp: "2024-01-20",
  },
  {
    id: "mrc-003",
    name: "Dr. Ananya Rao",
    type: "doctor",
    specialty: "General Medicine",
    organization: "Wellness Centre",
    location: "Queens",
    lastVisit: "2024-01-12",
    nextFollowUp: "2024-01-19",
  },
  {
    id: "mrc-004",
    name: "City Care Pharmacy",
    type: "pharmacy",
    organization: "City Care Pharmacy",
    location: "Manhattan",
    lastVisit: "2024-01-10",
    nextFollowUp: "2024-01-17",
  },
  {
    id: "mrc-005",
    name: "Metro Diagnostics",
    type: "diagnostic-center",
    organization: "Metro Diagnostics",
    location: "Bronx",
    lastVisit: "2024-01-08",
    nextFollowUp: "2024-01-15",
  },
  {
    id: "mrc-006",
    name: "Dr. Vikram Singh",
    type: "doctor",
    specialty: "Pediatrics",
    organization: "Children's Hospital",
    location: "New York",
    lastVisit: "2024-01-15",
    nextFollowUp: "2024-01-22",
  },
];
