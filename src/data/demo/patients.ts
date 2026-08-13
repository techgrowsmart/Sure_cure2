import { DoctorPatient } from "@/types";

export interface DemoPatient extends DoctorPatient {
  image?: string;
  phone?: string;
  city?: string;
  bloodGroup?: string;
  allergies?: string[];
}

export const patients: DemoPatient[] = [
  {
    id: "patient-aarav-mehta",
    name: "Aarav Mehta",
    image: "/demo/avatars/patients/aarav-mehta.jpg",
    age: 28,
    gender: "male",
    bloodGroup: "O+",
    lastVisit: "2024-01-10",
    nextAppointment: "2024-01-25",
    activeConditions: ["Hypertension"],
    mainConcern: "Follow-up for blood pressure",
    phone: "+91 98765 43210",
    city: "Mumbai",
    allergies: ["Penicillin"]
  },
  {
    id: "patient-priya-sharma",
    name: "Priya Sharma",
    image: "/demo/avatars/patients/priya-sharma.jpg",
    age: 32,
    gender: "female",
    bloodGroup: "A+",
    lastVisit: "2024-01-12",
    nextAppointment: "2024-01-20",
    activeConditions: ["Type 2 Diabetes"],
    mainConcern: "Blood sugar fluctuations",
    phone: "+91 98765 43211",
    city: "Delhi",
    allergies: []
  },
  {
    id: "patient-rohan-das",
    name: "Rohan Das",
    image: "/demo/avatars/patients/rohan-das.jpg",
    age: 45,
    gender: "male",
    bloodGroup: "B+",
    lastVisit: "2023-12-28",
    activeConditions: ["Lower Back Pain"],
    mainConcern: "Chronic back pain assessment",
    phone: "+91 98765 43212",
    city: "Bangalore"
  },
  {
    id: "patient-ananya-rao",
    name: "Ananya Rao",
    image: "/demo/avatars/patients/ananya-rao.jpg",
    age: 24,
    gender: "female",
    bloodGroup: "O-",
    lastVisit: "2024-01-05",
    activeConditions: ["Seasonal Allergies"],
    mainConcern: "Recent allergic reaction",
    phone: "+91 98765 43213",
    city: "Hyderabad"
  },
  {
    id: "patient-vikram-singh",
    name: "Vikram Singh",
    image: "/demo/avatars/patients/vikram-singh.jpg",
    age: 52,
    gender: "male",
    bloodGroup: "AB+",
    lastVisit: "2024-01-14",
    nextAppointment: "2024-01-28",
    activeConditions: ["High Cholesterol"],
    mainConcern: "Dietary consultation",
    phone: "+91 98765 43214",
    city: "Pune"
  },
  {
    id: "patient-neha-roy",
    name: "Neha Roy",
    image: "/demo/avatars/patients/neha-roy.jpg",
    age: 29,
    gender: "female",
    bloodGroup: "A-",
    lastVisit: "2024-01-08",
    activeConditions: ["Anemia"],
    mainConcern: "Fatigue and dizziness",
    phone: "+91 98765 43215",
    city: "Kolkata"
  },
  {
    id: "patient-ishita-banerjee",
    name: "Ishita Banerjee",
    image: "/demo/avatars/patients/ishita-banerjee.jpg",
    age: 38,
    gender: "female",
    bloodGroup: "B-",
    lastVisit: "2024-01-11",
    activeConditions: ["Migraine"],
    mainConcern: "Severe headache management",
    phone: "+91 98765 43216",
    city: "Chennai"
  },
  {
    id: "patient-arjun-kapoor",
    name: "Arjun Kapoor",
    age: 31,
    gender: "male",
    bloodGroup: "O+",
    lastVisit: "2023-12-20",
    activeConditions: [],
    mainConcern: "Annual health checkup",
    phone: "+91 98765 43217",
    city: "Mumbai"
  },
  {
    id: "patient-kabir-sen",
    name: "Kabir Sen",
    age: 42,
    gender: "male",
    bloodGroup: "A+",
    lastVisit: "2024-01-02",
    activeConditions: ["Asthma"],
    mainConcern: "Shortness of breath",
    phone: "+91 98765 43218",
    city: "Delhi"
  },
  {
    id: "patient-meera-nair",
    name: "Meera Nair",
    age: 65,
    gender: "female",
    bloodGroup: "B+",
    lastVisit: "2024-01-09",
    activeConditions: ["Arthritis"],
    mainConcern: "Joint pain in knees",
    phone: "+91 98765 43219",
    city: "Bangalore"
  },
  {
    id: "patient-sanya-gupta",
    name: "Sanya Gupta",
    age: 27,
    gender: "female",
    bloodGroup: "AB-",
    lastVisit: "2024-01-13",
    activeConditions: [],
    mainConcern: "Skin rash on arms",
    phone: "+91 98765 43220",
    city: "Hyderabad"
  },
  {
    id: "patient-aditya-bose",
    name: "Aditya Bose",
    age: 35,
    gender: "male",
    bloodGroup: "O+",
    lastVisit: "2023-12-15",
    activeConditions: ["Insomnia"],
    mainConcern: "Sleep disorder follow-up",
    phone: "+91 98765 43221",
    city: "Kolkata"
  },
  {
    id: "patient-nisha-verma",
    name: "Nisha Verma",
    age: 30,
    gender: "female",
    bloodGroup: "A+",
    lastVisit: "2024-01-07",
    activeConditions: ["PCOS"],
    mainConcern: "Hormonal balance check",
    phone: "+91 98765 43222",
    city: "Pune"
  },
  {
    id: "patient-raj-malhotra",
    name: "Raj Malhotra",
    age: 58,
    gender: "male",
    bloodGroup: "B+",
    lastVisit: "2024-01-15",
    activeConditions: ["Cataracts"],
    mainConcern: "Pre-surgery consultation",
    phone: "+91 98765 43223",
    city: "Mumbai"
  },
  {
    id: "patient-sneha-iyer",
    name: "Sneha Iyer",
    age: 33,
    gender: "female",
    bloodGroup: "O-",
    lastVisit: "2024-01-04",
    activeConditions: ["Thyroid Disorder"],
    mainConcern: "TSH level review",
    phone: "+91 98765 43224",
    city: "Chennai"
  },
  {
    id: "patient-rahul-sharma",
    name: "Rahul Sharma",
    age: 22,
    gender: "male",
    bloodGroup: "A-",
    lastVisit: "2023-12-22",
    activeConditions: ["Acne"],
    mainConcern: "Dermatological follow-up",
    phone: "+91 98765 43225",
    city: "Delhi"
  },
  {
    id: "patient-tanvi-khanna",
    name: "Tanvi Khanna",
    age: 40,
    gender: "female",
    bloodGroup: "B-",
    lastVisit: "2024-01-06",
    activeConditions: ["Vitamin D Deficiency"],
    mainConcern: "Fatigue check",
    phone: "+91 98765 43226",
    city: "Bangalore"
  },
  {
    id: "patient-yuvraj-singh",
    name: "Yuvraj Singh",
    age: 37,
    gender: "male",
    bloodGroup: "AB+",
    lastVisit: "2024-01-10",
    activeConditions: ["Gerd"],
    mainConcern: "Acid reflux management",
    phone: "+91 98765 43227",
    city: "Pune"
  },
  {
    id: "patient-kavita-reddy",
    name: "Kavita Reddy",
    age: 26,
    gender: "female",
    bloodGroup: "O+",
    lastVisit: "2024-01-12",
    activeConditions: [],
    mainConcern: "General wellness check",
    phone: "+91 98765 43228",
    city: "Hyderabad"
  },
  {
    id: "patient-manoj-tiwari",
    name: "Manoj Tiwari",
    age: 50,
    gender: "male",
    bloodGroup: "A+",
    lastVisit: "2024-01-01",
    activeConditions: ["High Blood Pressure"],
    mainConcern: "Medication review",
    phone: "+91 98765 43229",
    city: "Mumbai"
  }
];
