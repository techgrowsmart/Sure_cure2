import type { VeterinaryAnimalType, VeterinarySpecialty, VeterinaryServiceType } from "./types";

export const veterinaryAnimalTypes: readonly VeterinaryAnimalType[] = [
  { id: "small-animal-veterinarian", label: "Small Animal Veterinarian", description: "Dogs, cats, rabbits" },
  { id: "large-animal-veterinarian", label: "Large Animal Veterinarian", description: "Cattle, horses, buffalo" },
  { id: "poultry-veterinarian", label: "Poultry Veterinarian", description: "Chickens, ducks" },
  { id: "aquaculture-fish-veterinarian", label: "Aquaculture/Fish Veterinarian", description: "Fish & shrimp" },
  { id: "exotic-pet-veterinarian", label: "Exotic Pet Veterinarian", description: "Birds, reptiles, rodents" },
  { id: "wildlife-veterinarian", label: "Wildlife Veterinarian", description: "Wild animals" },
  { id: "zoo-veterinarian", label: "Zoo Veterinarian", description: "Zoo animals" },
] as const;

export const veterinarySpecialties: readonly VeterinarySpecialty[] = [
  { id: "veterinary-surgery", label: "Veterinary Surgery", description: "All animal surgeries" },
  { id: "veterinary-medicine", label: "Veterinary Medicine", description: "Internal diseases" },
  { id: "veterinary-cardiology", label: "Veterinary Cardiology", description: "Heart diseases" },
  { id: "veterinary-neurology", label: "Veterinary Neurology", description: "Brain & nerve" },
  { id: "veterinary-dermatology", label: "Veterinary Dermatology", description: "Skin & coat" },
  { id: "veterinary-oncology", label: "Veterinary Oncology", description: "Cancer in animals" },
  { id: "veterinary-ophthalmology", label: "Veterinary Ophthalmology", description: "Eye care" },
  { id: "veterinary-dentistry", label: "Veterinary Dentistry", description: "Teeth & oral" },
  { id: "veterinary-radiology", label: "Veterinary Radiology", description: "Imaging" },
  { id: "veterinary-pathology", label: "Veterinary Pathology", description: "Lab diagnosis" },
  { id: "veterinary-anesthesiology", label: "Veterinary Anesthesiology", description: "Pain management" },
  { id: "veterinary-gynecology", label: "Veterinary Gynecology", description: "Reproduction" },
  { id: "veterinary-nutrition", label: "Veterinary Nutrition", description: "Diet & feed" },
  { id: "veterinary-parasitology", label: "Veterinary Parasitology", description: "Parasites & worms" },
  { id: "veterinary-microbiology", label: "Veterinary Microbiology", description: "Infections" },
  { id: "veterinary-pharmacology", label: "Veterinary Pharmacology", description: "Drug management" },
  { id: "veterinary-forensics", label: "Veterinary Forensics", description: "Legal investigations" },
  { id: "veterinary-public-health", label: "Veterinary Public Health", description: "Zoonotic diseases" },
  { id: "veterinary-epidemiology", label: "Veterinary Epidemiology", description: "Disease outbreak" },
  { id: "veterinary-preventive-medicine", label: "Veterinary Preventive Medicine", description: "Vaccination programs" },
] as const;

export const veterinaryServiceTypes: readonly VeterinaryServiceType[] = [
  { id: "clinical-veterinarian", label: "Clinical Veterinarian", description: "Hospital/clinic practice" },
  { id: "mobile-veterinary-service", label: "Mobile Veterinary Service", description: "On-site/doorstep care" },
  { id: "emergency-veterinary-care", label: "Emergency Veterinary Care", description: "24/7 animal emergency" },
  { id: "veterinary-research", label: "Veterinary Research", description: "R&D and lab work" },
  { id: "government-veterinary-officer", label: "Government Veterinary Officer", description: "Public animal health" },
  { id: "pet-grooming-wellness", label: "Pet Grooming & Wellness", description: "Non-medical care" },
  { id: "livestock-management", label: "Livestock Management", description: "Farm animal health" },
] as const;
