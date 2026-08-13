import { Hospital } from "@/types";

export interface DemoHospital extends Hospital {
  gallery: string[];
  address: string;
  city: string;
  open24Hours: boolean;
  phone: string;
  services: string[];
  beds?: number;
  doctors?: number;
  description: string;
  mapQuery: string;
  website?: string;
  sourceLabel: string;
  latitude: number;
  longitude: number;
  dataOrigin?: "real-local-listing" | "synthetic-demo";
}

const siliguri = "Siliguri, West Bengal";
const neotiaImage = "/demo/facilities/siliguri/neotia-getwel.jpg";
const desunImage = "/demo/facilities/siliguri/desun-hospital.jpg";
const nbncImage = "/demo/facilities/siliguri/north-bengal-neuro.jpg";
const surakshaImage = "/demo/facilities/siliguri/suraksha-diagnostics.jpg";
const lalImage = "/demo/facilities/siliguri/dr-lal-pathlabs.jpg";

const DEPARTMENT_ID_MAP: Record<string, string> = {
  "Cardiology": "cardiology",
  "Neurology": "neurology",
  "Gastroenterology": "gastroenterology",
  "Orthopaedics": "orthopedics",
  "Orthopedics": "orthopedics",
  "Paediatrics": "pediatrics",
  "Pediatrics": "pediatrics",
  "Critical Care": "emergency-medicine",
  "Nephrology": "nephrology",
  "Oncology": "oncology",
  "Neurosurgery": "neurosurgery",
  "Radiology": "radiology",
  "Pathology": "pathology",
  "Blood Tests": "hematology-lab",
  "Preventive Health": "clinical-biochemistry-lab",
  "Home Collection": "home-collection-service-provider",
  "MRI": "mri-center",
  "CT Scan": "ct-scan-center",
  "X-Ray": "x-ray-center",
  "Ultrasonography": "ultrasound-sonography-center",
};

const HOSPITAL_TYPE_MAP: Record<string, string> = {
  "hospital": "multispecialty-hospital",
  "clinic": "general-hospital",
  "laboratory": "clinical-pathology-lab",
  "diagnostic-center": "mri-center",
  "pharmacy": "private-hospital",
  "blood-bank": "immunohematology-lab",
};

// Curated from facility-owned websites and official location directories in August 2026.
// Ratings and review totals are deliberately omitted rather than copying volatile Google data.
const rawHospitals: DemoHospital[] = [
  {
    id: "neotia-getwel-siliguri", name: "Neotia Getwel Multispecialty Hospital", type: "hospital",
    image: neotiaImage, gallery: [neotiaImage], rating: 0, reviewCount: 0, location: siliguri,
    address: "Uttorayon, Behind City Centre, Matigara, Siliguri, West Bengal 734010", city: "Siliguri",
    specialties: ["Cardiology", "Neurology", "Gastroenterology", "Orthopaedics", "Paediatrics"],
    emergencyAvailable: true, open24Hours: true, phone: "+91 353 305 3000", verified: true,
    services: ["Emergency", "Critical Care", "Diagnostics", "Surgery", "Pharmacy"],
    description: "A multispecialty hospital at Uttorayon, Matigara, serving Siliguri and North Bengal.",
    mapQuery: "Neotia Getwel Multispecialty Hospital Siliguri", website: "https://neotiagetwelsiliguri.com", sourceLabel: "Official facility website",
    latitude: 26.7254897, longitude: 88.3936653,
  },
  {
    id: "desun-hospital-siliguri", name: "DESUN Hospital Siliguri", type: "hospital",
    image: desunImage, gallery: [desunImage], rating: 0, reviewCount: 0, location: siliguri,
    address: "Beside North Bengal Medical College, Asian Highway, Siliguri, West Bengal", city: "Siliguri",
    specialties: ["Cardiology", "Critical Care", "Neurology", "Nephrology", "Oncology"],
    emergencyAvailable: true, open24Hours: true, phone: "+91 90517 15171", verified: true, beds: 304,
    services: ["24/7 Emergency", "Trauma Care", "Burn Unit", "Diagnostics", "Pharmacy"],
    description: "A superspecialty hospital near North Bengal Medical College with emergency, trauma and critical-care services.",
    mapQuery: "DESUN Hospital Siliguri", website: "https://www.desunsiliguri.com", sourceLabel: "Official facility website",
    latitude: 26.6856278, longitude: 88.3960007,
  },
  {
    id: "north-bengal-neuro-centre", name: "North Bengal Neuro Centre", type: "hospital",
    image: nbncImage, gallery: [nbncImage], rating: 0, reviewCount: 0, location: siliguri,
    address: "Megh Nath Saha Sarani, Pradhan Nagar, Siliguri, West Bengal 734003", city: "Siliguri",
    specialties: ["Neurology", "Neurosurgery", "Cardiology", "Orthopaedics", "Radiology"],
    emergencyAvailable: true, open24Hours: true, phone: "+91 83730 49859", verified: true,
    services: ["Emergency", "MRI", "CT Scan", "Pathology", "Critical Care"],
    description: "A multispecialty hospital in Pradhan Nagar with a long-standing focus on neurological and diagnostic care.",
    mapQuery: "North Bengal Neuro Centre Siliguri", website: "https://www.nbnc.in", sourceLabel: "Official facility website",
    latitude: 26.7048, longitude: 88.4097,
  },
  {
    id: "suraksha-diagnostics-siliguri", name: "Suraksha Diagnostics — Siliguri", type: "diagnostic-center",
    image: surakshaImage, gallery: [surakshaImage], rating: 0, reviewCount: 0, location: siliguri,
    address: "Sevoke Road, Siliguri, West Bengal 734001", city: "Siliguri",
    specialties: ["Pathology", "MRI", "CT Scan", "X-Ray", "Ultrasonography"],
    emergencyAvailable: false, open24Hours: false, phone: "", verified: true,
    services: ["Pathology", "MRI", "CT Scan", "X-Ray", "USG"],
    description: "A full-service diagnostic centre providing pathology and advanced imaging services in Siliguri.",
    mapQuery: "Suraksha Diagnostic Siliguri", website: "https://www.surakshanet.com/centre/siliguri", sourceLabel: "Official centre page",
    latitude: 26.7237453, longitude: 88.4278711,
  },
  {
    id: "dr-lal-pathlabs-sevoke-road", name: "Dr Lal PathLabs — Sevoke Road", type: "laboratory",
    image: lalImage, gallery: [lalImage], rating: 0, reviewCount: 0, location: siliguri,
    address: "175 Unity Building, Sevoke Road, 2nd Mile, Siliguri, West Bengal 734001", city: "Siliguri",
    specialties: ["Pathology", "Blood Tests", "Preventive Health", "Home Collection"],
    emergencyAvailable: false, open24Hours: false, phone: "+91 80625 64352", verified: true,
    services: ["Blood Tests", "Health Packages", "Sample Collection", "Online Reports"],
    description: "An official Dr Lal PathLabs patient service centre at 2nd Mile, Sevoke Road.",
    mapQuery: "Dr Lal PathLabs 175 Sevoke Road Siliguri", website: "https://labs.lalpathlabs.com/West%20Bengal-Siliguri", sourceLabel: "Official lab locator",
    latitude: 26.726693, longitude: 88.430171,
  },
  {
    id: "dr-lal-pathlabs-hakimpara", name: "Dr Lal PathLabs — Hakimpara", type: "laboratory",
    image: lalImage, gallery: [lalImage], rating: 0, reviewCount: 0, location: siliguri,
    address: "72 Raja Rammohan Roy Road, Hakimpara, Siliguri, West Bengal 734001", city: "Siliguri",
    specialties: ["Pathology", "Blood Tests", "Preventive Health", "Home Collection"],
    emergencyAvailable: false, open24Hours: false, phone: "+91 80625 65613", verified: true,
    services: ["Blood Tests", "Health Packages", "Sample Collection", "Online Reports"],
    description: "An official Dr Lal PathLabs patient service centre near the Old Malaria Office in Hakimpara.",
    mapQuery: "Dr Lal PathLabs 72 Raja Rammohan Roy Road Hakimpara Siliguri", website: "https://labs.lalpathlabs.com/West%20Bengal-Siliguri", sourceLabel: "Official lab locator",
    latitude: 26.717211, longitude: 88.432799,
  },
  {
    id: "dr-lal-pathlabs-milanpally", name: "Dr Lal PathLabs — Milanpally", type: "laboratory",
    image: lalImage, gallery: [lalImage], rating: 0, reviewCount: 0, location: siliguri,
    address: "Ground Floor, Darjiling, Milan Samity Club, Milanpally, Siliguri, West Bengal 734001", city: "Siliguri",
    specialties: ["Pathology", "Blood Tests", "Preventive Health", "Home Collection"],
    emergencyAvailable: false, open24Hours: false, phone: "+91 80625 64344", verified: true,
    services: ["Blood Tests", "Health Packages", "Sample Collection", "Online Reports"],
    description: "An official Dr Lal PathLabs patient service centre in Milanpally.",
    mapQuery: "Dr Lal PathLabs Milanpally Siliguri", website: "https://labs.lalpathlabs.com/West%20Bengal-Siliguri", sourceLabel: "Official lab locator",
    latitude: 26.6994872, longitude: 88.4182464,
  },
];

function normalizeHospitalFacility(h: DemoHospital): DemoHospital {
  const mappedType = HOSPITAL_TYPE_MAP[h.type];
  const departmentIds = h.specialties
    .map(s => DEPARTMENT_ID_MAP[s])
    .filter((s): s is string => !!s);

  return {
    ...h,
    hospitalTypeId: mappedType,
    departmentIds,
    ownershipId: "private-hospital",
    capacityId: h.beds ? (h.beds >= 500 ? "mega-hospital" : h.beds >= 100 ? "large-hospital" : h.beds >= 30 ? "medium-hospital" : "small-nursing-home") : "large-hospital",
    careLevelId: "state-level-hospital",
  };
}

export const hospitals: DemoHospital[] = rawHospitals.map(normalizeHospitalFacility);
