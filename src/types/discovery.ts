import type { WhatsAppContact } from "./contact";

export interface Address {
  line1?: string;
  line2?: string;
  area?: string;
  city: string;
  state: string;
  pincode?: string;
  country?: string;
  full?: string;
}

export interface BusinessHours {
  monday?: { open: string; close: string } | null;
  tuesday?: { open: string; close: string } | null;
  wednesday?: { open: string; close: string } | null;
  thursday?: { open: string; close: string } | null;
  friday?: { open: string; close: string } | null;
  saturday?: { open: string; close: string } | null;
  sunday?: { open: string; close: string } | null;
}

export interface ExternalBusinessSource {
  provider: "google-maps" | "official-site" | "local-directory";
  externalId?: string;
  sourceUrl?: string;
  lastVerifiedAt: string;
}

export type DiscoveryEntityType =
  | "doctor"
  | "veterinarian"
  | "hospital"
  | "clinic"
  | "laboratory"
  | "diagnostic-center"
  | "pharmacy"
  | "blood-bank"
  | "ambulance-provider"
  | "pet-shop"
  | "pet-service";

export interface VeterinaryProvider {
  id: string;
  type: "veterinarian";
  name: string;
  image?: string;
  imageOrigin?: "authorized-business" | "google-places" | "illustrative-fallback";
  bio?: string;
  animalTypeIds: string[];
  specializationIds: string[];
  serviceTypeIds: string[];
  clinicName?: string;
  address: Address;
  coordinates?: { latitude: number; longitude: number };
  phone?: string;
  rating?: number;
  reviewCount?: number;
  openingHours?: BusinessHours;
  open24Hours?: boolean;
  emergencyAvailable?: boolean;
  verified?: boolean;
  source?: ExternalBusinessSource;
  dataOrigin: "real-local-listing" | "synthetic-demo";
  whatsappContact?: WhatsAppContact;
}

export interface PetCareBusiness {
  id: string;
  type:
    | "pet-shop"
    | "pet-pharmacy"
    | "pet-grooming"
    | "pet-boarding"
    | "pet-training"
    | "pet-diagnostics";
  name: string;
  image?: string;
  address: Address;
  coordinates?: { latitude: number; longitude: number };
  phone?: string;
  rating?: number;
  reviewCount?: number;
  openingHours?: BusinessHours;
  services?: string[];
  source?: ExternalBusinessSource;
  dataOrigin: "real-local-listing" | "synthetic-demo";
  whatsappContact?: WhatsAppContact;
}

type BloodGroup = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-";

export interface BloodBank {
  id: string;
  name: string;
  typeId: string;
  image?: string;
  coverImage?: string;
  galleryImages?: string[];
  address: Address;
  coordinates?: { latitude: number; longitude: number };
  phone?: string;
  whatsapp?: string;
  whatsappEnabled?: boolean;
  open24Hours?: boolean;
  openingHours?: BusinessHours;
  rating?: number;
  reviewCount?: number;
  services: string[];
  bloodGroupAvailability?: {
    group: BloodGroup;
    status: "available" | "limited" | "urgent-need" | "unknown";
    lastUpdatedAt?: string;
  }[];
  source?: ExternalBusinessSource;
  lastVerifiedAt?: string;
  dataOrigin: "real-local-listing" | "synthetic-demo";
  whatsappContact?: WhatsAppContact;
}

export interface DiscoveryEntity {
  id: string;
  name: string;
  type: DiscoveryEntityType;
  image?: string;
  address: Address;
  coordinates?: { latitude: number; longitude: number };
  phone?: string;
  rating?: number;
  reviewCount?: number;
  open24Hours?: boolean;
  emergencyAvailable?: boolean;
  verified?: boolean;
  source?: ExternalBusinessSource;
  dataOrigin: "real-local-listing" | "synthetic-demo";
}
