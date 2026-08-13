import type { DemoDoctor } from "./doctors";
import type { DemoHospital } from "./hospitals";
import type { BloodBank, PetCareBusiness, VeterinaryProvider } from "@/types";

const firstNames = ["Aditi", "Arindam", "Riya", "Sayan", "Madhurima", "Debanjan", "Nandini", "Anirban", "Ishani", "Soumyadeep"];
const lastNames = ["Banerjee", "Chakraborty", "Das", "Dutta", "Ghosh"];
const localities = ["Sevoke Road", "Pradhan Nagar", "Hakimpara", "Champasari", "Matigara", "Milanpally", "Ashram Para", "Salugara", "Dagapur", "Khalpara"];
const doctorSpecialties = [
  ["General Physician", "general-physician"], ["Cardiology", "cardiology"], ["Dermatology", "dermatology"],
  ["Pediatrics", "pediatric-medicine"], ["Orthopedic Surgeon", "orthopedic-surgery"], ["Neurology", "neurology"],
  ["Gynecology", "obstetrics-gynecology"], ["ENT Specialist", "ent-surgery"], ["Ophthalmology", "ophthalmology"],
  ["Gastroenterology", "gastroenterology"],
] as const;
const doctorImages = [
  "/demo/avatars/doctors/ananya-rao.jpg", "/demo/avatars/doctors/arjun-mehta.jpg", "/demo/avatars/doctors/neha-kapoor.jpg",
  "/demo/avatars/doctors/rahul-sen.jpg", "/demo/avatars/doctors/priya-sharma.jpg", "/demo/avatars/doctors/rohan-das.jpg",
  "/demo/avatars/doctors/meera-iyer.jpg", "/demo/avatars/doctors/amit-verma.jpg", "/demo/avatars/doctors/sunita-nair.jpg",
  "/demo/avatars/doctors/vikram-oberoi.jpg",
];

function coordinate(index: number) {
  return {
    latitude: 26.69 + ((index * 17) % 58) / 1000,
    longitude: 88.37 + ((index * 23) % 78) / 1000,
  };
}

export const syntheticDoctors: DemoDoctor[] = Array.from({ length: 50 }, (_, index) => {
  const specialty = doctorSpecialties[index % doctorSpecialties.length];
  const locality = localities[index % localities.length];
  const name = `Dr. ${firstNames[index % firstNames.length]} ${lastNames[Math.floor(index / 10)]}`;
  const point = coordinate(index);
  return {
    id: `demo-doctor-${String(index + 1).padStart(2, "0")}`,
    name,
    role: "doctor",
    image: doctorImages[index % doctorImages.length],
    specialty: specialty[0],
    specializationId: specialty[1],
    medicalSystemId: "allopathic",
    facility: `${localities[(index + 3) % localities.length]} Medical Clinic`,
    experienceYears: 5 + (index % 21),
    rating: 4 + (index % 10) / 10,
    reviewCount: 38 + index * 11,
    consultationFee: 400 + (index % 8) * 150,
    languages: index % 3 === 0 ? ["Bengali", "Hindi", "English"] : ["Bengali", "Hindi"],
    verified: false,
    consultationModes: index % 4 === 0 ? ["In-person", "Video Consultation"] : ["In-person"],
    nextAvailableSlot: index % 3 === 0 ? "Today, 4:30 PM" : index % 3 === 1 ? "Tomorrow, 10:00 AM" : "Next available this week",
    bio: `${name} is an illustrative SureCure provider profile for exploring ${specialty[0].toLowerCase()} discovery and booking experiences in ${locality}.`,
    tags: [specialty[0], "Patient Care"],
    latitude: point.latitude,
    longitude: point.longitude,
    dataOrigin: "synthetic-demo",
    whatsappContact: { whatsappNumber: `+91 90000${String(10000 + index)}`, whatsappVerified: false, whatsappBusiness: false, patientContactEnabled: true },
  } as DemoDoctor & { dataOrigin: "synthetic-demo" };
});

const hospitalPrefixes = ["North Point", "Green Valley", "Himalayan", "Cityline", "Teesta", "Sunrise", "Carebridge", "Medivista", "Pineview", "Sanjeevani"];
const hospitalImages = [
  "/demo/facilities/siliguri/neotia-getwel.jpg", "/demo/facilities/siliguri/desun-hospital.jpg",
  "/demo/facilities/siliguri/north-bengal-neuro.jpg", "/demo/fallback/hospital.jpg",
];

export const syntheticHospitals: DemoHospital[] = Array.from({ length: 50 }, (_, index) => {
  const locality = localities[index % localities.length];
  const point = coordinate(index + 50);
  const name = `${hospitalPrefixes[index % hospitalPrefixes.length]} ${index % 4 === 0 ? "Speciality Hospital" : "Care Hospital"} ${Math.floor(index / 10) + 1}`;
  return {
    id: `demo-hospital-${String(index + 1).padStart(2, "0")}`,
    name,
    type: "hospital",
    image: hospitalImages[index % hospitalImages.length],
    gallery: [hospitalImages[index % hospitalImages.length]],
    rating: 4 + (index % 9) / 10,
    reviewCount: 72 + index * 17,
    location: `${locality}, Siliguri`,
    address: `${12 + index}, ${locality}, Siliguri, West Bengal 734001`,
    city: "Siliguri",
    specialties: ["General Medicine", "Emergency Medicine", index % 2 ? "Cardiology" : "Orthopedics", index % 3 ? "Pediatrics" : "Neurology"],
    departmentIds: ["general-medicine", "emergency-medicine", index % 2 ? "cardiology" : "orthopedics"],
    emergencyAvailable: index % 5 !== 0,
    open24Hours: index % 5 !== 0,
    phone: `+91 7003 ${String(410000 + index).slice(-6)}`,
    verified: false,
    services: ["Outpatient Care", "Diagnostics", "Pharmacy", index % 2 ? "Emergency" : "Day Care"],
    beds: 30 + (index % 10) * 20,
    doctors: 8 + (index % 15),
    description: `Illustrative multispecialty facility profile serving the ${locality} area for realistic SureCure discovery demonstrations.`,
    mapQuery: `${name}, ${locality}, Siliguri`,
    sourceLabel: "SureCure illustrative demo dataset",
    latitude: point.latitude,
    longitude: point.longitude,
    hospitalTypeId: "multispecialty-hospital",
    ownershipId: "private-hospital",
    capacityId: index % 3 === 0 ? "medium-hospital" : "small-hospital",
    careLevelId: "district-level-hospital",
    dataOrigin: "synthetic-demo",
    whatsappContact: { whatsappNumber: `+91 7003 ${String(410000 + index).slice(-6)}`, whatsappVerified: false, whatsappBusiness: true, patientContactEnabled: true },
  } as DemoHospital & { dataOrigin: "synthetic-demo" };
});

export const syntheticDiagnostics: DemoHospital[] = Array.from({ length: 50 }, (_, index) => {
  const locality = localities[index % localities.length];
  const point = coordinate(index + 210);
  const diagnostic = index % 2 === 0;
  const name = `${hospitalPrefixes[index % hospitalPrefixes.length]} ${diagnostic ? "Diagnostics" : "Pathology Lab"} ${Math.floor(index / 10) + 1}`;
  return {
    id: `demo-diagnostic-${String(index + 1).padStart(2, "0")}`,
    name,
    type: diagnostic ? "diagnostic-center" : "laboratory",
    image: "/demo/fallback/diagnostic-centre.jpg",
    gallery: ["/demo/fallback/diagnostic-centre.jpg"],
    rating: 4 + (index % 9) / 10,
    reviewCount: 25 + index * 6,
    location: `${locality}, Siliguri`,
    address: `${42 + index}, ${locality}, Siliguri, West Bengal 734001`,
    city: "Siliguri",
    specialties: diagnostic ? ["Pathology", "MRI", "CT Scan", "X-Ray"] : ["Pathology", "Blood Tests", "Home Collection"],
    departmentIds: diagnostic ? ["pathology", "mri-center", "ct-scan-center"] : ["pathology", "hematology-lab", "home-collection-service-provider"],
    emergencyAvailable: false,
    open24Hours: false,
    phone: `+91 7003 ${String(520000 + index).slice(-6)}`,
    verified: false,
    services: diagnostic ? ["Pathology", "MRI", "CT Scan", "X-Ray"] : ["Blood Tests", "Home Collection", "Online Reports"],
    description: `Illustrative diagnostic facility for exploring SureCure test booking and contact experiences in ${locality}.`,
    mapQuery: `${name}, ${locality}, Siliguri`,
    sourceLabel: "SureCure illustrative demo dataset",
    latitude: point.latitude,
    longitude: point.longitude,
    dataOrigin: "synthetic-demo",
    whatsappContact: { whatsappNumber: `+91 7003 ${String(520000 + index).slice(-6)}`, whatsappVerified: false, whatsappBusiness: true, patientContactEnabled: true },
  } as DemoHospital;
});

const vetFirstNames = ["Ritwik", "Poulami", "Aniket", "Sneha", "Subhajit", "Moumita", "Ayan", "Koyel", "Rohan", "Tanushree"];

export const syntheticVeterinaryProviders: VeterinaryProvider[] = Array.from({ length: 50 }, (_, index) => {
  const locality = localities[index % localities.length];
  const point = coordinate(index + 100);
  return {
    id: `demo-vet-${String(index + 1).padStart(2, "0")}`,
    type: "veterinarian",
    name: `Dr. ${vetFirstNames[index % vetFirstNames.length]} ${lastNames[Math.floor(index / 10)]}`,
    imageOrigin: "illustrative-fallback",
    clinicName: `${hospitalPrefixes[index % hospitalPrefixes.length]} Pet Clinic`,
    animalTypeIds: index % 4 === 0 ? ["small-animal-veterinarian", "exotic-pet-veterinarian"] : ["small-animal-veterinarian"],
    specializationIds: index % 3 === 0 ? ["veterinary-surgery", "veterinary-medicine"] : ["veterinary-medicine"],
    serviceTypeIds: index % 7 === 0 ? ["clinical-veterinarian", "emergency-veterinary-care"] : ["clinical-veterinarian"],
    address: { line1: `${20 + index}, ${locality}`, area: locality, city: "Siliguri", state: "West Bengal", pincode: "734001", full: `${20 + index}, ${locality}, Siliguri, West Bengal 734001` },
    coordinates: point,
    phone: `+91 9832 ${String(510000 + index).slice(-6)}`,
    rating: 4 + (index % 10) / 10,
    reviewCount: 24 + index * 7,
    emergencyAvailable: index % 7 === 0,
    open24Hours: index % 11 === 0,
    verified: false,
    bio: "Illustrative veterinary provider profile created for SureCure discovery and booking demonstrations.",
    source: { provider: "local-directory", lastVerifiedAt: "2026-08-10" },
    dataOrigin: "synthetic-demo",
    whatsappContact: { whatsappNumber: `+91 9832 ${String(510000 + index).slice(-6)}`, whatsappVerified: false, whatsappBusiness: false, patientContactEnabled: true },
  };
});

const bloodCentrePrefixes = ["Jeevan Jyoti", "Red Hope", "North Bengal", "Teesta Lifeline", "Siliguri Community", "Himalayan Care", "Seva", "Rotary Friends", "People's", "Sunrise"];

export const syntheticBloodBanks: BloodBank[] = Array.from({ length: 50 }, (_, index) => {
  const locality = localities[index % localities.length];
  const point = coordinate(index + 150);
  return {
    id: `demo-blood-bank-${String(index + 1).padStart(2, "0")}`,
    name: `${bloodCentrePrefixes[index % bloodCentrePrefixes.length]} Blood Centre ${Math.floor(index / 10) + 1}`,
    typeId: index % 3 === 0 ? "hospital-blood-bank" : "independent-blood-bank",
    image: "/demo/blood-banks/blood-centre-01.png",
    address: { line1: `${31 + index}, ${locality}`, area: locality, city: "Siliguri", state: "West Bengal", pincode: "734001", full: `${31 + index}, ${locality}, Siliguri, West Bengal 734001` },
    coordinates: point,
    phone: `+91 353 ${String(260000 + index).slice(-6)}`,
    open24Hours: index % 4 === 0,
    rating: 4 + (index % 9) / 10,
    reviewCount: 18 + index * 5,
    services: ["blood-donation", "blood-component-availability", index % 2 ? "emergency-blood-support" : "component-separation"],
    bloodGroupAvailability: ["A+", "B+", "AB+", "O+"].map((group) => ({ group: group as "A+" | "B+" | "AB+" | "O+", status: "unknown" as const })),
    source: { provider: "local-directory", lastVerifiedAt: "2026-08-10" },
    dataOrigin: "synthetic-demo",
    whatsappContact: { whatsappNumber: `+91 9007 ${String(610000 + index).slice(-6)}`, whatsappVerified: false, whatsappBusiness: true, patientContactEnabled: true },
  };
});

export const syntheticPetCareBusinesses: PetCareBusiness[] = [
  {
    id: "demo-pet-care-001",
    type: "pet-shop",
    name: "SureCure Demo Pet Market",
    image: "/demo/pet-care/pet-shop-01.png",
    address: { line1: "Sevoke Road", area: "2nd Mile", city: "Siliguri", state: "West Bengal", pincode: "734001", full: "Sevoke Road, 2nd Mile, Siliguri, West Bengal 734001" },
    phone: "+91 90070 43001",
    rating: 4.7,
    reviewCount: 64,
    services: ["pet-food", "pet-accessories", "grooming"],
    dataOrigin: "synthetic-demo",
    whatsappContact: { whatsappNumber: "+91 90070 43001", whatsappVerified: false, whatsappBusiness: true, patientContactEnabled: true },
  },
];
