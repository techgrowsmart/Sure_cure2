export interface DoctorAppointment {
  id: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  date: string;
  time: string;
  reason: string;
  visitType: "in-person" | "video-consultation" | "home-visit";
  status: "confirmed" | "pending" | "completed" | "cancelled";
  notes?: string;
}

export const mockDoctorAppointments: DoctorAppointment[] = [
  {
    id: "doc-apt-001",
    patientId: "pat-001",
    patientName: "Aarav Mehta",
    patientAge: 42,
    date: "2024-01-15",
    time: "09:00 AM",
    reason: "Follow-up Consultation",
    visitType: "in-person",
    status: "confirmed",
    notes: "Blood pressure monitoring",
  },
  {
    id: "doc-apt-002",
    patientId: "pat-002",
    patientName: "Priya Sharma",
    patientAge: 36,
    date: "2024-01-15",
    time: "10:30 AM",
    reason: "Cardiology Consultation",
    visitType: "video-consultation",
    status: "confirmed",
    notes: "ECG review",
  },
  {
    id: "doc-apt-003",
    patientId: "pat-003",
    patientName: "Rohan Das",
    patientAge: 58,
    date: "2024-01-15",
    time: "12:00 PM",
    reason: "Post-treatment Review",
    visitType: "in-person",
    status: "confirmed",
  },
  {
    id: "doc-apt-004",
    patientId: "pat-004",
    patientName: "Ananya Rao",
    patientAge: 29,
    date: "2024-01-15",
    time: "02:30 PM",
    reason: "Initial Consultation",
    visitType: "in-person",
    status: "pending",
  },
  {
    id: "doc-apt-005",
    patientId: "pat-005",
    patientName: "Vikram Singh",
    patientAge: 45,
    date: "2024-01-15",
    time: "04:00 PM",
    reason: "Medication Review",
    visitType: "video-consultation",
    status: "confirmed",
  },
  {
    id: "doc-apt-006",
    patientId: "pat-006",
    patientName: "Meera Patel",
    patientAge: 52,
    date: "2024-01-16",
    time: "09:30 AM",
    reason: "Diabetes Management",
    visitType: "in-person",
    status: "confirmed",
  },
];
