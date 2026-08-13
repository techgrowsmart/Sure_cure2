export interface DoctorReport {
  id: string;
  patientId: string;
  patientName: string;
  title: string;
  type: "blood-test" | "ecg" | "radiology" | "pathology" | "prescription" | "consultation";
  date: string;
  status: "pending-review" | "reviewed";
  notes?: string;
}

export const mockDoctorReports: DoctorReport[] = [
  {
    id: "doc-rep-001",
    patientId: "pat-001",
    patientName: "Aarav Mehta",
    title: "CBC Blood Test",
    type: "blood-test",
    date: "2024-01-15",
    status: "pending-review",
    notes: "All parameters within normal range",
  },
  {
    id: "doc-rep-002",
    patientId: "pat-002",
    patientName: "Priya Sharma",
    title: "ECG Report",
    type: "ecg",
    date: "2024-01-14",
    status: "pending-review",
  },
  {
    id: "doc-rep-003",
    patientId: "pat-003",
    patientName: "Rohan Das",
    title: "Lipid Profile",
    type: "blood-test",
    date: "2024-01-13",
    status: "reviewed",
    notes: "Cholesterol levels improved",
  },
  {
    id: "doc-rep-004",
    patientId: "pat-005",
    patientName: "Vikram Singh",
    title: "Chest X-Ray",
    type: "radiology",
    date: "2024-01-12",
    status: "pending-review",
  },
  {
    id: "doc-rep-005",
    patientId: "pat-006",
    patientName: "Meera Patel",
    title: "HbA1c Test",
    type: "blood-test",
    date: "2024-01-11",
    status: "reviewed",
    notes: "HbA1c at 7.2% - needs monitoring",
  },
  {
    id: "doc-rep-006",
    patientId: "pat-001",
    patientName: "Aarav Mehta",
    title: "Consultation Summary",
    type: "consultation",
    date: "2024-01-10",
    status: "reviewed",
  },
  {
    id: "doc-rep-007",
    patientId: "pat-002",
    patientName: "Priya Sharma",
    title: "Thyroid Function Test",
    type: "pathology",
    date: "2024-01-09",
    status: "pending-review",
  },
];
