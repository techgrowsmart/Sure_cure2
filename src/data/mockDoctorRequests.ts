export interface AppointmentRequest {
  id: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  requestedDate: string;
  requestedTime: string;
  reason: string;
  visitType: "in-person" | "video-consultation" | "home-visit";
  status: "pending" | "accepted" | "declined" | "reschedule-requested";
  patientNote?: string;
}

export const mockDoctorRequests: AppointmentRequest[] = [
  {
    id: "req-001",
    patientId: "pat-009",
    patientName: "Suresh Kumar",
    patientAge: 48,
    requestedDate: "2024-01-16",
    requestedTime: "10:00 AM",
    reason: "Chest pain evaluation",
    visitType: "in-person",
    status: "pending",
    patientNote: "Experiencing mild chest discomfort for 2 days",
  },
  {
    id: "req-002",
    patientId: "pat-010",
    patientName: "Lakshmi Iyer",
    patientAge: 55,
    requestedDate: "2024-01-17",
    requestedTime: "02:00 PM",
    reason: "Follow-up after medication change",
    visitType: "video-consultation",
    status: "pending",
  },
  {
    id: "req-003",
    patientId: "pat-011",
    patientName: "Rajesh Menon",
    patientAge: 62,
    requestedDate: "2024-01-18",
    requestedTime: "11:30 AM",
    reason: "Annual cardiac checkup",
    visitType: "in-person",
    status: "reschedule-requested",
    patientNote: "Need to reschedule to afternoon",
  },
  {
    id: "req-004",
    patientId: "pat-012",
    patientName: "Kavita Reddy",
    patientAge: 41,
    requestedDate: "2024-01-19",
    requestedTime: "09:00 AM",
    reason: "Second opinion on diagnosis",
    visitType: "video-consultation",
    status: "pending",
  },
];
