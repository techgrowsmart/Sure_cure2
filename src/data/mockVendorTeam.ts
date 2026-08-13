export interface VendorTeamMember {
  id: string;
  name: string;
  role: "doctor" | "nurse" | "technician" | "administrator";
  department: string;
  availability: "available" | "on-duty" | "unavailable";
  shift: string;
}

export const mockVendorTeam: VendorTeamMember[] = [
  {
    id: "vteam-001",
    name: "Dr. Sarah Jenkins",
    role: "doctor",
    department: "Cardiology",
    availability: "available",
    shift: "Morning",
  },
  {
    id: "vteam-002",
    name: "Dr. James Chen",
    role: "doctor",
    department: "Orthopedics",
    availability: "on-duty",
    shift: "Afternoon",
  },
  {
    id: "vteam-003",
    name: "Dr. Ananya Rao",
    role: "doctor",
    department: "General Medicine",
    availability: "available",
    shift: "Morning",
  },
  {
    id: "vteam-004",
    name: "Nurse Priya Sharma",
    role: "nurse",
    department: "Cardiology",
    availability: "on-duty",
    shift: "Night",
  },
  {
    id: "vteam-005",
    name: "Technician Rohan Das",
    role: "technician",
    department: "Radiology",
    availability: "available",
    shift: "Morning",
  },
  {
    id: "vteam-006",
    name: "Administrator Divya Nair",
    role: "administrator",
    department: "Operations",
    availability: "available",
    shift: "Day",
  },
];
