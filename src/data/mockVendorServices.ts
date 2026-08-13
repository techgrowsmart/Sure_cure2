export interface VendorService {
  id: string;
  name: string;
  category: string;
  price: number;
  availability: "available" | "unavailable";
  turnaroundTime: string;
  status: "active" | "inactive";
}

export const mockVendorServices: VendorService[] = [
  {
    id: "vserv-001",
    name: "Cardiology Consultation",
    category: "Consultation",
    price: 150,
    availability: "available",
    turnaroundTime: "30 min",
    status: "active",
  },
  {
    id: "vserv-002",
    name: "ECG",
    category: "Diagnostics",
    price: 50,
    availability: "available",
    turnaroundTime: "15 min",
    status: "active",
  },
  {
    id: "vserv-003",
    name: "MRI",
    category: "Radiology",
    price: 300,
    availability: "available",
    turnaroundTime: "24 hours",
    status: "active",
  },
  {
    id: "vserv-004",
    name: "Blood Test",
    category: "Laboratory",
    price: 40,
    availability: "available",
    turnaroundTime: "4 hours",
    status: "active",
  },
  {
    id: "vserv-005",
    name: "X-Ray",
    category: "Radiology",
    price: 80,
    availability: "available",
    turnaroundTime: "1 hour",
    status: "active",
  },
  {
    id: "vserv-006",
    name: "Home Sample Collection",
    category: "Laboratory",
    price: 25,
    availability: "available",
    turnaroundTime: "Same day",
    status: "active",
  },
];
