export interface DoctorPatient {
  id: string;
  name: string;
  age: number;
  gender: "male" | "female" | "other";
  lastVisit: string;
  nextAppointment?: string;
  activeConditions: string[];
  mainConcern: string;
  lastReport?: string;
}

export const mockDoctorPatients: DoctorPatient[] = [
  {
    id: "pat-001",
    name: "Aarav Mehta",
    age: 42,
    gender: "male",
    lastVisit: "2024-01-15",
    nextAppointment: "2024-01-22",
    activeConditions: ["Hypertension", "Type 2 Diabetes"],
    mainConcern: "Blood pressure management",
    lastReport: "CBC Blood Test",
  },
  {
    id: "pat-002",
    name: "Priya Sharma",
    age: 36,
    gender: "female",
    lastVisit: "2024-01-13",
    nextAppointment: "2024-01-20",
    activeConditions: ["Arrhythmia"],
    mainConcern: "Cardiac evaluation",
    lastReport: "ECG Report",
  },
  {
    id: "pat-003",
    name: "Rohan Das",
    age: 58,
    gender: "male",
    lastVisit: "2024-01-11",
    nextAppointment: "2024-01-18",
    activeConditions: ["Post-surgical recovery"],
    mainConcern: "Post-operative review",
    lastReport: "Surgery Summary",
  },
  {
    id: "pat-004",
    name: "Ananya Rao",
    age: 29,
    gender: "female",
    lastVisit: "2024-01-08",
    activeConditions: ["Migraine"],
    mainConcern: "Chronic headaches",
  },
  {
    id: "pat-005",
    name: "Vikram Singh",
    age: 45,
    gender: "male",
    lastVisit: "2024-01-10",
    nextAppointment: "2024-01-17",
    activeConditions: ["Hyperlipidemia"],
    mainConcern: "Cholesterol management",
    lastReport: "Lipid Profile",
  },
  {
    id: "pat-006",
    name: "Meera Patel",
    age: 52,
    gender: "female",
    lastVisit: "2024-01-12",
    activeConditions: ["Type 2 Diabetes", "Hypertension"],
    mainConcern: "Diabetes management",
    lastReport: "HbA1c Test",
  },
  {
    id: "pat-007",
    name: "Karthik Rajan",
    age: 38,
    gender: "male",
    lastVisit: "2024-01-05",
    activeConditions: ["Asthma"],
    mainConcern: "Respiratory issues",
  },
  {
    id: "pat-008",
    name: "Divya Nair",
    age: 33,
    gender: "female",
    lastVisit: "2024-01-07",
    activeConditions: ["Anxiety"],
    mainConcern: "Stress management",
  },
];
