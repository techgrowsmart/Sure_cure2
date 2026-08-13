export interface AmbulanceRequest {
  id: string;
  patientName: string;
  pickup: string;
  destination: string;
  distance: string;
  priority: "critical" | "urgent" | "routine";
  status: "new" | "assigned" | "en-route" | "completed" | "cancelled";
  requestTime: string;
  assignedVehicle?: string;
  medicalNotes?: string;
}

export const mockAmbulanceRequests: AmbulanceRequest[] = [
  {
    id: "amb-req-001",
    patientName: "Arjun Mehta",
    pickup: "Park Street, Sector 4",
    destination: "City Care Hospital",
    distance: "4.2 km",
    priority: "critical",
    status: "new",
    requestTime: "10:30 AM",
    medicalNotes: "Chest pain, suspected cardiac issue",
  },
  {
    id: "amb-req-002",
    patientName: "Neha Roy",
    pickup: "Salt Lake, Block A",
    destination: "Metro Medical Centre",
    distance: "6.8 km",
    priority: "urgent",
    status: "assigned",
    requestTime: "10:15 AM",
    assignedVehicle: "AMB-01",
    medicalNotes: "Severe migraine, nausea",
  },
  {
    id: "amb-req-003",
    patientName: "Rajesh Kumar",
    pickup: "Dum Dum Park",
    destination: "City Care Hospital",
    distance: "3.5 km",
    priority: "routine",
    status: "en-route",
    requestTime: "09:45 AM",
    assignedVehicle: "AMB-02",
    medicalNotes: "Post-surgery discharge transport",
  },
  {
    id: "amb-req-004",
    patientName: "Priya Singh",
    pickup: "New Alipore",
    destination: "Wellness Centre",
    distance: "5.1 km",
    priority: "urgent",
    status: "completed",
    requestTime: "09:00 AM",
    assignedVehicle: "AMB-03",
    medicalNotes: "Fracture, leg injury",
  },
];
