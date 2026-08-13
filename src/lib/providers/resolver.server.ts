import "server-only";
import type { WhatsAppContact } from "@/types/contact";

export interface ProviderRecord { 
  id: string; 
  slug: string; 
  name: string; 
  entityType: string; 
  image?: string; 
  coverImage?: string; 
  galleryImages?: string[]; 
  specialty?: string; 
  specialties: string[]; 
  services: string[]; 
  address: { 
    full?: string; 
    area?: string; 
    city: string; 
    state: string; 
    pincode?: string 
  }; 
  phone?: string; 
  whatsappContact?: WhatsAppContact; 
  rating?: number; 
  reviewCount?: number; 
  verified?: boolean; 
  open24Hours?: boolean; 
  emergencyAvailable?: boolean; 
  coordinates?: { 
    latitude: number; 
    longitude: number 
  }; 
  animalTypeIds?: string[]; 
  clinic?: string; 
  bio?: string[]; 
  experienceYears?: number; 
  languages?: string[]; 
  consultationFee?: number; 
  consultationModes?: string[]; 
  nextAvailableSlot?: string; 
  tags?: string[]; 
  dataOrigin?: "real-local-listing" | "synthetic-demo"; 
  description?: string; 
  openingHours?: string[]; 
  professionalTitle?: string; 
  company?: string; 
  territory?: string; 
  therapyAreas?: string[]; 
  productSpecialties?: string[]; 
  businessEmail?: string; 
  businessPhone?: string; 
}

// Database functionality removed - using mock data only
export async function getProviderById(providerId: string): Promise<ProviderRecord | null> {
  return null;
}
