import { MedicalReport } from "@/types";

export interface DemoReport extends MedicalReport {
  patientId: string;
  patientName: string;
  facilityId: string;
  facilityName: string;
  summary: string;
}

export const reports: DemoReport[] = [
  {
    id: "rep-1",
    title: "Complete Blood Count",
    patientId: "patient-aarav-mehta",
    patientName: "Aarav Mehta",
    provider: "Dr. Ananya Rao",
    facilityId: "sunrise-healthcare",
    facilityName: "Sunrise Healthcare Institute",
    category: "blood-test",
    date: "2024-01-05",
    status: "ready",
    summary: "All parameters within normal range. Hemoglobin: 14.5 g/dL, WBC: 7,500 /mcL.",
    viewUrl: "/demo/reports/cbc-aarav.pdf"
  },
  {
    id: "rep-2",
    title: "Lipid Profile",
    patientId: "patient-aarav-mehta",
    patientName: "Aarav Mehta",
    provider: "Dr. Sarah Jenkins",
    facilityId: "city-care-hospital",
    facilityName: "City Care Hospital",
    category: "blood-test",
    date: "2024-01-08",
    status: "ready",
    summary: "LDL slightly elevated (135 mg/dL). Recommended dietary changes and follow-up in 3 months.",
    viewUrl: "/demo/reports/lipid-aarav.pdf"
  },
  {
    id: "rep-3",
    title: "ECG Report",
    patientId: "patient-vikram-singh",
    patientName: "Vikram Singh",
    provider: "Dr. Sarah Jenkins",
    facilityId: "city-care-hospital",
    facilityName: "City Care Hospital",
    category: "cardiology",
    date: "2024-01-14",
    status: "ready",
    summary: "Normal sinus rhythm. No significant abnormalities detected.",
    viewUrl: "/demo/reports/ecg-vikram.pdf"
  },
  {
    id: "rep-4",
    title: "Thyroid Function Test",
    patientId: "patient-sneha-iyer",
    patientName: "Sneha Iyer",
    provider: "Dr. Shalini Gupta",
    facilityId: "sunrise-healthcare",
    facilityName: "Sunrise Healthcare Institute",
    category: "blood-test",
    date: "2024-01-10",
    status: "ready",
    summary: "TSH: 5.2 mIU/L (High). Suggests mild hypothyroidism. Medication adjustment needed.",
    viewUrl: "/demo/reports/tsh-sneha.pdf"
  },
  {
    id: "rep-5",
    title: "Chest X-Ray",
    patientId: "patient-kabir-sen",
    patientName: "Kabir Sen",
    provider: "Dr. Ananya Rao",
    facilityId: "surecure-medical-center",
    facilityName: "SureCure Medical Centre",
    category: "radiology",
    date: "2024-01-02",
    status: "ready",
    summary: "Clear lung fields. Normal heart size. No acute pulmonary findings.",
    viewUrl: "/demo/reports/xray-kabir.pdf"
  },
  {
    id: "rep-6",
    title: "Blood Glucose Report",
    patientId: "patient-priya-sharma",
    patientName: "Priya Sharma",
    provider: "Dr. Ananya Rao",
    facilityId: "sunrise-healthcare",
    facilityName: "Sunrise Healthcare Institute",
    category: "blood-test",
    date: "2024-01-12",
    status: "ready",
    summary: "Fasting Blood Sugar: 126 mg/dL. Postprandial (2h): 180 mg/dL. Indicates diabetes under moderate control.",
    viewUrl: "/demo/reports/glucose-priya.pdf"
  },
  {
    id: "rep-7",
    title: "Consultation Summary",
    patientId: "patient-ishita-banerjee",
    patientName: "Ishita Banerjee",
    provider: "Dr. Rahul Sen",
    facilityId: "metro-medical-center",
    facilityName: "Metro Medical Center",
    category: "consultation",
    date: "2024-01-11",
    status: "ready",
    summary: "Migraine diagnosis confirmed. Prescribed sumatriptan for acute attacks and riboflavin as prophylaxis.",
    viewUrl: "/demo/reports/consult-ishita.pdf"
  },
  {
    id: "rep-8",
    title: "Ultrasound Abdomen",
    patientId: "patient-manoj-tiwari",
    patientName: "Manoj Tiwari",
    provider: "Dr. Amit Verma",
    facilityId: "greenfield-hospital",
    facilityName: "Greenfield Multispeciality Hospital",
    category: "diagnostics",
    date: "2024-01-15",
    status: "pending",
    summary: "Scanning for kidney stones. Report expected within 24 hours.",
  },
  {
    id: "rep-9",
    title: "Prescription - Allergy",
    patientId: "patient-ananya-rao",
    patientName: "Ananya Rao",
    provider: "Dr. Neha Kapoor",
    facilityId: "lakeview-clinic",
    facilityName: "Lakeview Clinic",
    category: "prescription",
    date: "2024-01-05",
    status: "ready",
    summary: "Prescribed Cetirizine 10mg once daily for 7 days and hydrocortisone cream for topical application.",
    viewUrl: "/demo/reports/rx-allergy-ananya.pdf"
  },
  {
    id: "rep-10",
    title: "Lipid Profile",
    patientId: "patient-vikram-singh",
    patientName: "Vikram Singh",
    provider: "Dr. Sarah Jenkins",
    facilityId: "city-care-hospital",
    facilityName: "City Care Hospital",
    category: "blood-test",
    date: "2023-12-20",
    status: "ready",
    summary: "Total Cholesterol: 220 mg/dL (High). HDL: 45 mg/dL. LDL: 150 mg/dL.",
    viewUrl: "/demo/reports/lipid-vikram.pdf"
  }
];
