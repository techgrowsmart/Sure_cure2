export interface DoctorService { id: string; name: string; category: string; description?: string }
export interface PracticeLocation { name: string; schedule: string; primary?: boolean }
export interface DoctorProfile {
  id: string; name: string; image: string; title: string; specialty: string; credentials: string[];
  registrationNumber: string; verified: boolean; biography: string[]; services: DoctorService[];
  contact: { email: string; officePhone: string; whatsapp: string };
  practiceLocations: PracticeLocation[]; languages: string[];
}

export const defaultDoctorProfile: DoctorProfile = {
  id: "dr-sarah-jenkins", name: "Dr. Sarah Jenkins", image: "/demo/avatars/doctors/sarah-jenkins.jpg",
  title: "MD, FACC", specialty: "Interventional Cardiology", credentials: ["Heart Failure Specialist"],
  registrationNumber: "12345-ABC", verified: true,
  biography: [
    "Dr. Sarah Jenkins is a board-certified Interventional Cardiologist with over 15 years of experience in diagnosing and treating complex cardiovascular conditions. She is dedicated to providing compassionate, evidence-based care tailored to each patient's unique needs, focusing on both acute interventions and long-term heart failure management.",
    "Her approach combines state-of-the-art medical technology with a holistic understanding of patient wellness, ensuring clear communication and collaborative decision-making throughout the treatment journey.",
  ],
  services: [
    { id: "consultation", name: "Comprehensive Consultation", category: "Consultation" },
    { id: "ecg", name: "ECG / EKG", category: "Diagnostics" },
    { id: "echo", name: "Echocardiogram", category: "Cardiac Imaging" },
    { id: "stress", name: "Stress Testing", category: "Diagnostics" },
  ],
  contact: { email: "dr.s.jenkins@surecure.com", officePhone: "+1 (555) 123-4567", whatsapp: "+1 (555) 987-6543" },
  practiceLocations: [{ name: "SureCure Family Clinic", schedule: "Mon–Wed, Fri: 9 AM – 5 PM", primary: true }, { name: "City General Hospital", schedule: "Thursdays: 8 AM – 1 PM" }],
  languages: ["English (Native)", "Spanish (Fluent)", "French (Basic)"],
};
