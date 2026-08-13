export interface VendorDepartment {
  id: string;
  name: string;
  head: string;
  doctorCount: number;
  operatingHours: string;
  status: "active" | "inactive";
}

export const mockVendorDepartments: VendorDepartment[] = [
  {
    id: "vdept-001",
    name: "Cardiology",
    head: "Dr. Sarah Jenkins",
    doctorCount: 8,
    operatingHours: "24/7",
    status: "active",
  },
  {
    id: "vdept-002",
    name: "Orthopedics",
    head: "Dr. James Chen",
    doctorCount: 6,
    operatingHours: "8 AM - 8 PM",
    status: "active",
  },
  {
    id: "vdept-003",
    name: "General Medicine",
    head: "Dr. Ananya Rao",
    doctorCount: 10,
    operatingHours: "24/7",
    status: "active",
  },
  {
    id: "vdept-004",
    name: "Pediatrics",
    head: "Dr. Vikram Singh",
    doctorCount: 5,
    operatingHours: "9 AM - 6 PM",
    status: "active",
  },
  {
    id: "vdept-005",
    name: "Radiology",
    head: "Dr. Meera Patel",
    doctorCount: 4,
    operatingHours: "8 AM - 10 PM",
    status: "active",
  },
  {
    id: "vdept-006",
    name: "Diagnostics",
    head: "Dr. Karthik Rajan",
    doctorCount: 7,
    operatingHours: "7 AM - 9 PM",
    status: "active",
  },
];
