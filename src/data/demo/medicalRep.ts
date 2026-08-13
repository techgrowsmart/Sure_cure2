import { MedicalRepContact, MedicalRepProduct, MedicalRepVisit, MedicalRepFollowUp } from "@/types";

export interface MedicalRepProfileSeed {
  id: string;
  name: string;
  email: string;
  professionalTitle: string;
  company: string;
  employeeId?: string;
  therapyAreas: string[];
  productSpecialties: string[];
  territory: string;
  city: string;
  state: string;
  country: string;
  experienceYears: number;
  businessEmail: string;
  businessPhone: string;
  publicWhatsApp?: string;
  publicWhatsAppEnabled: boolean;
  bio: string;
  languages: string[];
  businessAddress?: string;
  latitude?: number;
  longitude?: number;
  image?: string;
  coverImage?: string;
  verified: boolean;
}

export const medicalRepProfile: MedicalRepProfileSeed = {
  id: "medrep-alex-morgan",
  name: "Alex Morgan",
  email: "alex.morgan@surecure.test",
  professionalTitle: "Senior Medical Representative",
  company: "SureCure Pharma",
  employeeId: "SC-REP-7721",
  therapyAreas: ["Cardiology", "Endocrinology", "General Medicine"],
  productSpecialties: ["CardioCare XR", "GlucoBalance", "VitaCore"],
  territory: "Mumbai West",
  city: "Mumbai",
  state: "Maharashtra",
  country: "India",
  experienceYears: 6,
  businessEmail: "alex.morgan@surecure.test",
  businessPhone: "+91 98765 43210",
  publicWhatsApp: "+919876543210",
  publicWhatsAppEnabled: true,
  bio: "Senior Medical Representative with 6+ years of experience in cardiovascular, endocrine, and general medicine portfolios. Focused on building long-term, evidence-based relationships with healthcare providers across Mumbai West.",
  languages: ["English", "Hindi", "Marathi"],
  businessAddress: "SureCure Pharma, Bandra West, Mumbai, Maharashtra 400050",
  latitude: 19.076,
  longitude: 72.8777,
  image: "/demo/avatars/representatives/alex-morgan.jpg",
  coverImage: "/demo/facilities/hospitals/city-care-exterior.jpg",
  verified: true,
};

export interface DemoMedicalRepContact extends MedicalRepContact {
  image?: string;
  relationshipStatus: "excellent" | "good" | "fair" | "needs-attention";
  city: string;
}

export const medicalRepContacts: DemoMedicalRepContact[] = [
  {
    id: "cont-1",
    name: "Dr. Sarah Jenkins",
    image: "/demo/avatars/doctors/sarah-jenkins.jpg",
    type: "doctor",
    specialty: "Cardiology",
    organization: "City Care Hospital",
    location: "Central District",
    city: "Mumbai",
    lastVisit: "2024-01-08",
    nextFollowUp: "2024-01-22",
    relationshipStatus: "excellent"
  },
  {
    id: "cont-2",
    name: "Dr. Rahul Sen",
    image: "/demo/avatars/doctors/rahul-sen.jpg",
    type: "doctor",
    specialty: "Neurology",
    organization: "Metro Medical Center",
    location: "North Wing",
    city: "Mumbai",
    lastVisit: "2024-01-12",
    nextFollowUp: "2024-01-25",
    relationshipStatus: "good"
  },
  {
    id: "cont-3",
    name: "Dr. Ananya Rao",
    image: "/demo/avatars/doctors/ananya-rao.jpg",
    type: "doctor",
    specialty: "General Medicine",
    organization: "Sunrise Healthcare Institute",
    location: "East End",
    city: "Mumbai",
    lastVisit: "2024-01-05",
    nextFollowUp: "2024-01-19",
    relationshipStatus: "excellent"
  },
  {
    id: "cont-4",
    name: "Dr. Arjun Mehta",
    image: "/demo/avatars/doctors/arjun-mehta.jpg",
    type: "doctor",
    specialty: "Orthopedics",
    organization: "City Care Hospital",
    location: "Central District",
    city: "Mumbai",
    lastVisit: "2023-12-28",
    nextFollowUp: "2024-01-15",
    relationshipStatus: "good"
  },
  {
    id: "cont-5",
    name: "SureCure Pharmacy",
    image: "/demo/facilities/pharmacies/wellness-meds-exterior.jpg",
    type: "pharmacy",
    organization: "SureCure Pharmacy",
    location: "Medical Hub",
    city: "Mumbai",
    lastVisit: "2024-01-14",
    nextFollowUp: "2024-01-28",
    relationshipStatus: "excellent"
  },
  {
    id: "cont-6",
    name: "Precision Pathology",
    image: "/demo/facilities/labs/precision-lab-exterior.jpg",
    type: "diagnostic-center",
    organization: "Precision Pathology",
    location: "Science Park",
    city: "Mumbai",
    lastVisit: "2024-01-10",
    nextFollowUp: "2024-01-24",
    relationshipStatus: "good"
  }
];

export const medicalRepProducts: MedicalRepProduct[] = [
  {
    id: "prod-1",
    name: "CardioCare XR",
    category: "Cardiovascular",
    keyUse: "Extended release for hypertension management",
    targetSpecialties: ["Cardiology", "General Medicine"],
    discussionCount: 45
  },
  {
    id: "prod-2",
    name: "GlucoBalance",
    category: "Endocrinology",
    keyUse: "Support for healthy blood sugar levels",
    targetSpecialties: ["Endocrinology", "General Medicine"],
    discussionCount: 32
  },
  {
    id: "prod-3",
    name: "Respira Plus",
    category: "Pulmonology",
    keyUse: "Relief for chronic respiratory conditions",
    targetSpecialties: ["Pulmonology", "General Medicine", "Pediatrics"],
    discussionCount: 28
  },
  {
    id: "prod-4",
    name: "JointEase",
    category: "Orthopedics",
    keyUse: "Anti-inflammatory for joint pain relief",
    targetSpecialties: ["Orthopedics", "Rheumatology", "Physical Therapy"],
    discussionCount: 15
  },
  {
    id: "prod-5",
    name: "VitaCore",
    category: "Nutrition",
    keyUse: "Comprehensive multivitamin supplement",
    targetSpecialties: ["General Medicine", "Pediatrics", "Geriatrics"],
    discussionCount: 56
  }
];

export const medicalRepVisits: MedicalRepVisit[] = [
  {
    id: "vis-1",
    professional: "Dr. Sarah Jenkins",
    organization: "City Care Hospital",
    date: "2024-01-15",
    time: "10:30 AM",
    purpose: "New product presentation: CardioCare XR",
    productsDiscussed: ["CardioCare XR", "VitaCore"],
    status: "confirmed"
  },
  {
    id: "vis-2",
    professional: "Dr. Ananya Rao",
    organization: "Sunrise Healthcare Institute",
    date: "2024-01-15",
    time: "02:00 PM",
    purpose: "Monthly stock review and feedback",
    productsDiscussed: ["GlucoBalance", "VitaCore"],
    status: "scheduled"
  },
  {
    id: "vis-3",
    professional: "Dr. Rahul Sen",
    organization: "Metro Medical Center",
    date: "2024-01-12",
    time: "11:00 AM",
    purpose: "Clinical study update discussion",
    productsDiscussed: ["Respira Plus"],
    status: "completed",
    notes: "Doctor expressed interest in the recent study results. Requested more samples."
  }
];

export const medicalRepFollowUps: MedicalRepFollowUp[] = [
  {
    id: "fup-1",
    contact: "Dr. Sarah Jenkins",
    organization: "City Care Hospital",
    reason: "Deliver requested clinical trial brochures",
    dueDate: "2024-01-17",
    relatedProduct: "CardioCare XR",
    status: "upcoming"
  },
  {
    id: "fup-2",
    contact: "SureCure Pharmacy",
    organization: "SureCure Pharmacy",
    reason: "Check inventory levels for GlucoBalance",
    dueDate: "2024-01-15",
    relatedProduct: "GlucoBalance",
    status: "due-today"
  },
  {
    id: "fup-3",
    contact: "Dr. Arjun Mehta",
    organization: "City Care Hospital",
    reason: "Follow up on sample feedback",
    dueDate: "2024-01-10",
    relatedProduct: "JointEase",
    status: "overdue"
  }
];
