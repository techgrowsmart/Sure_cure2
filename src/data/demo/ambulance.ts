import { AmbulanceVehicle, AmbulanceRequest } from "@/types";

export interface DemoAmbulanceProvider {
  id: string;
  name: string;
  image: string;
  rating: number;
  coverage: string[];
  responseTime: string;
  availableVehicles: number;
  features: string[];
  phone: string;
  verified: boolean;
  latitude?: number;
  longitude?: number;
  whatsappContact?: import("@/types/contact").WhatsAppContact;
}

export const ambulanceProviders: DemoAmbulanceProvider[] = [
  {
    id: "metro-emergency",
    name: "Metro Emergency Services",
    image: "/demo/ambulance/metro-emergency.jpg",
    rating: 4.8,
    coverage: ["Central Mumbai", "South Mumbai"],
    responseTime: "10-15 mins",
    availableVehicles: 8,
    features: ["ALS", "BLS", "ICU", "24/7"],
    phone: "+91 22 9999 1111",
    verified: true,
    whatsappContact: { whatsappNumber: "+91 90070 42001", whatsappVerified: false, whatsappBusiness: true, patientContactEnabled: true },
  },
  {
    id: "citycare-network",
    name: "CityCare Ambulance Network",
    image: "/demo/ambulance/citycare-network.jpg",
    rating: 4.7,
    coverage: ["Western Suburbs", "Andheri"],
    responseTime: "15-20 mins",
    availableVehicles: 12,
    features: ["ALS", "BLS", "Patient Transport"],
    phone: "+91 22 9999 2222",
    verified: true,
    whatsappContact: { whatsappNumber: "+91 90070 42002", whatsappVerified: false, whatsappBusiness: true, patientContactEnabled: true },
  },
  {
    id: "rapidmed-response",
    name: "RapidMed Response",
    image: "/demo/ambulance/rapidmed.jpg",
    rating: 4.9,
    coverage: ["Navi Mumbai", "Thane"],
    responseTime: "8-12 mins",
    availableVehicles: 5,
    features: ["ICU", "Neonatal", "ALS", "24/7"],
    phone: "+91 22 9999 3333",
    verified: true,
    whatsappContact: { whatsappNumber: "+91 90070 42003", whatsappVerified: false, whatsappBusiness: true, patientContactEnabled: true },
  }
];

export const ambulanceFleet: AmbulanceVehicle[] = [
  {
    id: "v-1",
    vehicleId: "AMB-001",
    type: "als",
    driver: "Ravi Kumar",
    crew: "Neha Sen (Paramedic)",
    location: "Central Zone Station",
    availability: "available"
  },
  {
    id: "v-2",
    vehicleId: "AMB-002",
    type: "bls",
    driver: "Suresh Pal",
    crew: "Amit Singh (EMT)",
    location: "South Wing Hospital",
    availability: "on-trip",
    currentAssignment: "REQ-452"
  },
  {
    id: "v-3",
    vehicleId: "AMB-003",
    type: "icu",
    driver: "Manoj Singh",
    crew: "Dr. K. Verma, Nurse Priya",
    location: "Main Base",
    availability: "available"
  },
  {
    id: "v-4",
    vehicleId: "AMB-004",
    type: "patient-transport",
    driver: "Anil Kapoor",
    crew: "Rahul Das (Attendant)",
    location: "Maintenance Yard",
    availability: "maintenance"
  },
  {
    id: "v-5",
    vehicleId: "AMB-005",
    type: "neonatal",
    driver: "Vikram Das",
    crew: "Nurse Elena (NICU Specialist)",
    location: "Children's Hospital Post",
    availability: "available"
  },
  {
    id: "v-6",
    vehicleId: "AMB-006",
    type: "als",
    driver: "Deepak Raj",
    crew: "Sanjay Gill (Paramedic)",
    location: "East Bypass Stand",
    availability: "on-trip",
    currentAssignment: "REQ-458"
  }
];

export const ambulanceRequests: AmbulanceRequest[] = [
  {
    id: "REQ-452",
    patientName: "Ishita Banerjee",
    pickup: "Flat 402, Green Apartments, Andheri",
    destination: "Metro Medical Center",
    distance: "3.5 km",
    priority: "urgent",
    status: "en-route",
    requestTime: "10 mins ago",
    assignedVehicle: "AMB-002",
    medicalNotes: "Patient has severe respiratory distress. Oxygen support initiated."
  },
  {
    id: "REQ-458",
    patientName: "Manoj Tiwari",
    pickup: "G-12, Science Park Residency",
    destination: "City Care Hospital",
    distance: "5.2 km",
    priority: "critical",
    status: "assigned",
    requestTime: "2 mins ago",
    assignedVehicle: "AMB-006",
    medicalNotes: "Suspected cardiac arrest. Defibrillator on standby."
  },
  {
    id: "REQ-445",
    patientName: "Sneha Iyer",
    pickup: "Sunrise Villa, Block C",
    destination: "Sunrise Healthcare Institute",
    distance: "1.8 km",
    priority: "routine",
    status: "completed",
    requestTime: "2 hours ago",
    assignedVehicle: "AMB-004",
    medicalNotes: "Dialysis patient transport."
  }
];
