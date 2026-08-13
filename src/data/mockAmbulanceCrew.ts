export interface AmbulanceCrewMember {
  id: string;
  name: string;
  role: "driver" | "paramedic" | "emt";
  assignedVehicle: string;
  shift: string;
  status: "on-duty" | "available" | "on-trip" | "off-duty";
  phone: string;
}

export const mockAmbulanceCrew: AmbulanceCrewMember[] = [
  {
    id: "amb-crew-001",
    name: "Rahul Sharma",
    role: "driver",
    assignedVehicle: "AMB-01",
    shift: "Morning",
    status: "on-trip",
    phone: "+1 (555) 111-0001",
  },
  {
    id: "amb-crew-002",
    name: "Dr. Ankit Patel",
    role: "paramedic",
    assignedVehicle: "AMB-01",
    shift: "Morning",
    status: "on-trip",
    phone: "+1 (555) 111-0002",
  },
  {
    id: "amb-crew-003",
    name: "Vikram Singh",
    role: "driver",
    assignedVehicle: "AMB-02",
    shift: "Afternoon",
    status: "on-trip",
    phone: "+1 (555) 111-0003",
  },
  {
    id: "amb-crew-004",
    name: "Amit Verma",
    role: "driver",
    assignedVehicle: "AMB-03",
    shift: "Morning",
    status: "available",
    phone: "+1 (555) 111-0004",
  },
  {
    id: "amb-crew-005",
    name: "Dr. Meera Nair",
    role: "paramedic",
    assignedVehicle: "AMB-03",
    shift: "Morning",
    status: "available",
    phone: "+1 (555) 111-0005",
  },
  {
    id: "amb-crew-006",
    name: "Sanjay Gupta",
    role: "driver",
    assignedVehicle: "AMB-04",
    shift: "Night",
    status: "available",
    phone: "+1 (555) 111-0006",
  },
  {
    id: "amb-crew-007",
    name: "Dr. Kavita Rao",
    role: "paramedic",
    assignedVehicle: "AMB-04",
    shift: "Night",
    status: "available",
    phone: "+1 (555) 111-0007",
  },
];
