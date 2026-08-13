export interface VendorEnquiry {
  id: string;
  name: string;
  service: string;
  message: string;
  date: string;
  time: string;
  status: "new" | "in-progress" | "responded" | "closed";
  contactPreference: "email" | "phone" | "in-person";
}

export const mockVendorEnquiries: VendorEnquiry[] = [
  {
    id: "venq-001",
    name: "Riya Sharma",
    service: "Cardiology appointment",
    message: "Looking for appointment availability for next week",
    date: "2024-01-15",
    time: "10:30 AM",
    status: "new",
    contactPreference: "phone",
  },
  {
    id: "venq-002",
    name: "Aman Verma",
    service: "MRI availability",
    message: "Need to know MRI scan availability and pricing",
    date: "2024-01-15",
    time: "10:05 AM",
    status: "responded",
    contactPreference: "email",
  },
  {
    id: "venq-003",
    name: "Priya Nair",
    service: "Laboratory services",
    message: "Inquiry about home sample collection",
    date: "2024-01-15",
    time: "09:45 AM",
    status: "in-progress",
    contactPreference: "phone",
  },
  {
    id: "venq-004",
    name: "Rajesh Kumar",
    service: "Emergency services",
    message: "24/7 emergency availability confirmation",
    date: "2024-01-14",
    time: "04:30 PM",
    status: "closed",
    contactPreference: "in-person",
  },
];
