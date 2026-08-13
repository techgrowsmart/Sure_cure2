import { patients } from "./patients";
import { doctors } from "./doctors";
import { hospitals } from "./hospitals";
import { healthThoughts } from "./healthThoughts";
import { appointments } from "./appointments";
import { reports } from "./reports";
import { ambulanceProviders, ambulanceFleet, ambulanceRequests } from "./ambulance";
import { medicalRepContacts, medicalRepProducts, medicalRepVisits, medicalRepFollowUps, medicalRepProfile } from "./medicalRep";
import { localData } from "../local";
import { syntheticBloodBanks, syntheticDiagnostics, syntheticDoctors, syntheticHospitals, syntheticPetCareBusinesses, syntheticVeterinaryProviders } from "./syntheticDiscovery";
import { pharmacies } from "./pharmacies";

export const demoData = {
  patients,
  doctors: [...doctors, ...syntheticDoctors],
  hospitals: [...hospitals, ...syntheticHospitals, ...syntheticDiagnostics],
  healthThoughts,
  appointments,
  reports,
  ambulance: {
    providers: ambulanceProviders,
    fleet: ambulanceFleet,
    requests: ambulanceRequests,
  },
  medicalRep: {
    profile: medicalRepProfile,
    contacts: medicalRepContacts,
    products: medicalRepProducts,
    visits: medicalRepVisits,
    followUps: medicalRepFollowUps,
  },
  veterinary: [...localData.veterinary, ...syntheticVeterinaryProviders],
  petCare: [...localData.petCare, ...syntheticPetCareBusinesses],
  bloodBanks: [...localData.bloodBanks, ...syntheticBloodBanks],
  pharmacies,
};

export * from "./patients";
export * from "./doctors";
export * from "./hospitals";
export * from "./healthThoughts";
export * from "./appointments";
export * from "./reports";
export * from "./ambulance";
export * from "./medicalRep";
export * from "./pharmacies";
