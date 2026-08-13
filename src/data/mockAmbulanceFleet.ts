export interface AmbulanceVehicle {
  id: string;
  vehicleId: string;
  type: "als" | "bls" | "icu" | "patient-transport" | "neonatal";
  driver: string;
  crew: string;
  location: string;
  availability: "available" | "on-trip" | "maintenance";
  currentAssignment?: string;
}

export const mockAmbulanceFleet: AmbulanceVehicle[] = [
  {
    id: "amb-veh-001",
    vehicleId: "AMB-01",
    type: "als",
    driver: "Rahul Sharma",
    crew: "Dr. Ankit Patel",
    location: "Central Depot",
    availability: "on-trip",
    currentAssignment: "amb-req-002",
  },
  {
    id: "amb-veh-002",
    vehicleId: "AMB-02",
    type: "bls",
    driver: "Vikram Singh",
    crew: "Paramedic Suresh Kumar",
    location: "North Zone",
    availability: "on-trip",
    currentAssignment: "amb-req-003",
  },
  {
    id: "amb-veh-003",
    vehicleId: "AMB-03",
    type: "als",
    driver: "Amit Verma",
    crew: "Dr. Meera Nair",
    location: "South Zone",
    availability: "available",
  },
  {
    id: "amb-veh-004",
    vehicleId: "AMB-04",
    type: "icu",
    driver: "Sanjay Gupta",
    crew: "Dr. Kavita Rao",
    location: "Central Depot",
    availability: "available",
  },
  {
    id: "amb-veh-005",
    vehicleId: "AMB-05",
    type: "patient-transport",
    driver: "Deepak Joshi",
    crew: "Nurse Priya Das",
    location: "East Zone",
    availability: "maintenance",
  },
  {
    id: "amb-veh-006",
    vehicleId: "AMB-06",
    type: "neonatal",
    driver: "Rajesh Yadav",
    crew: "Dr. Anjali Sharma",
    location: "Central Depot",
    availability: "available",
  },
  {
    id: "amb-veh-007",
    vehicleId: "AMB-07",
    type: "bls",
    driver: "Sunil Kumar",
    crew: "Paramedic Mohan Singh",
    location: "West Zone",
    availability: "available",
  },
  {
    id: "amb-veh-008",
    vehicleId: "AMB-08",
    type: "als",
    driver: "Pradeep Mishra",
    crew: "Dr. Sunita Reddy",
    location: "North Zone",
    availability: "available",
  },
];
