import { HealthcareCategory } from "@/types";

export const mockCategories: HealthcareCategory[] = [
  { id: "doctors", name: "Doctors", icon: "stethoscope", count: 245 },
  { id: "hospitals", name: "Hospitals", icon: "building", count: 56 },
  { id: "clinics", name: "Clinics", icon: "clinic", count: 89 },
  { id: "pathology", name: "Pathology", icon: "flask", count: 34 },
  { id: "diagnostics", name: "Diagnostics", icon: "scan", count: 67 },
  { id: "pharmacy", name: "Pharmacy", icon: "pill", count: 123 },
  { id: "ambulance", name: "Ambulance", icon: "ambulance", count: 28 },
  { id: "blood-bank", name: "Blood Bank", icon: "droplet", count: 15 },
  { id: "home-care", name: "Home Care", icon: "home", count: 45 },
  { id: "physiotherapy", name: "Physiotherapy", icon: "activity", count: 38 },
];
