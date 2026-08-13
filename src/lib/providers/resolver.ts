/* eslint-disable @typescript-eslint/no-explicit-any */
import { getCategoryLabel } from "@/data/medical-categories";
import { getEntityRaw, getEntityType } from "@/lib/entities/store";
import { slugify } from "@/lib/routes/providers";
import type { DiscoveryEntityType } from "@/types";
import { resolveDiscoveryImage, resolveVetProviderImage, resolveProviderImage, type DiscoveryImageOrigin } from "@/lib/media/discovery-images";
import type { WhatsAppContact } from "@/types/contact";

export interface ProviderRecord {
  id: string;
  slug: string;
  name: string;
  entityType: DiscoveryEntityType | "veterinarian" | "doctor" | string;
  image?: string;
  imageOrigin?: DiscoveryImageOrigin;
  coverImage?: string;
  galleryImages?: string[];
  specialty?: string;
  specialties: string[];
  services: string[];
  address: { full?: string; area?: string; city: string; state: string; pincode?: string };
  phone?: string;
  whatsappContact?: WhatsAppContact;
  rating?: number;
  reviewCount?: number;
  verified?: boolean;
  open24Hours?: boolean;
  emergencyAvailable?: boolean;
  coordinates?: { latitude: number; longitude: number };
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
  beds?: number;
  doctorCount?: number;
  openingHours?: string[];
  accreditations?: { name: string; issuer?: string; year?: string }[];
  professionalTitle?: string;
  company?: string;
  employeeId?: string;
  territory?: string;
  therapyAreas?: string[];
  productSpecialties?: string[];
  businessEmail?: string;
  businessPhone?: string;
}

function makeSlug(id: string, name: string): string {
  const candidate = slugify(name);
  return candidate || id;
}

export function getProviderById(providerId: string): ProviderRecord | null {
  const decoded = decodeURIComponent(providerId);
  const raw = getEntityRaw(decoded);
  const type = getEntityType(decoded);
  if (!raw) return null;

  if (type === "doctor") {
    const doctor = raw as any;
    const image = resolveProviderImage({ id: doctor.id, entityType: "doctor", localImage: doctor.image });
    return {
      id: doctor.id,
      slug: makeSlug(doctor.id, doctor.name),
      name: doctor.name,
      entityType: "doctor",
      image: image.src,
      imageOrigin: image.origin,
      specialty: doctor.specialty,
      specialties: [doctor.specialty],
      services: [],
      address: {
        full: `${doctor.facility}, Siliguri, West Bengal`,
        city: "Siliguri",
        state: "West Bengal",
      },
      phone: undefined,
      rating: doctor.rating,
      reviewCount: doctor.reviewCount,
      verified: doctor.verified,
      bio: [doctor.bio],
      experienceYears: doctor.experienceYears,
      languages: doctor.languages,
      whatsappContact: doctor.whatsappContact,
      consultationFee: doctor.consultationFee,
      consultationModes: doctor.consultationModes,
      nextAvailableSlot: doctor.nextAvailableSlot,
      tags: doctor.tags,
      clinic: doctor.facility,
      dataOrigin: doctor.dataOrigin,
    };
  }

  if (type === "veterinarian") {
    const vet = raw as any;
    const image = vet.id === "sil-vet-003"
      ? resolveDiscoveryImage({ id: vet.id, entityType: "veterinary-clinic", localImage: vet.image })
      : resolveVetProviderImage({ id: vet.id, entityType: "veterinarian", localImage: vet.imageOrigin === "illustrative-fallback" ? undefined : vet.image });
    return {
      id: vet.id,
      slug: makeSlug(vet.id, vet.name),
      name: vet.name,
      entityType: "veterinarian",
      image: image.src,
      imageOrigin: image.origin,
      specialty: getCategoryLabel("veterinary.specialty", vet.specializationIds[0] ?? ""),
      specialties: vet.specializationIds.map((id: string) => getCategoryLabel("veterinary.specialty", id)),
      services: vet.serviceTypeIds.map((id: string) => getCategoryLabel("veterinary.service", id)),
      address: vet.address,
      phone: vet.phone,
      rating: vet.rating,
      reviewCount: vet.reviewCount,
      verified: vet.verified ?? true,
      open24Hours: vet.open24Hours,
      emergencyAvailable: vet.emergencyAvailable,
      coordinates: vet.coordinates,
      animalTypeIds: vet.animalTypeIds,
      clinic: vet.clinicName,
      bio: vet.bio ? [vet.bio] : undefined,
      coverImage: image.src,
      galleryImages: [image.src, "/demo/veterinary/veterinary-clinic-01.png", "/demo/fallback/pet-care.png"],
      dataOrigin: vet.dataOrigin,
      whatsappContact: vet.whatsappContact,
    };
  }

  if (type === "hospital" || type === "clinic" || type === "laboratory" || type === "diagnostic-center") {
    const hospital = raw as any;
    const image = resolveDiscoveryImage({ id: hospital.id, entityType: hospital.type, localImage: hospital.image });
    const profileCover = hospital.id === "neotia-getwel-siliguri" ? "/demo/facilities/hospitals/city-care-exterior.jpg" : image.src;
    const suppliedGallery = hospital.id === "neotia-getwel-siliguri" ? [] : (hospital.gallery ?? []);
    return {
      id: hospital.id,
      slug: makeSlug(hospital.id, hospital.name),
      name: hospital.name,
      entityType: hospital.type,
      image: image.src,
      imageOrigin: image.origin,
      coverImage: profileCover,
      galleryImages: [...new Set([
        ...suppliedGallery,
        profileCover,
        hospital.type === "hospital" ? "/demo/facilities/hospitals/city-care-exterior.jpg" : "/demo/facilities/labs/precision-lab-exterior.jpg",
        hospital.type === "hospital" ? "/demo/facilities/hospitals/fallback.jpg" : "/demo/facilities/labs/fallback.jpg",
        "/demo/fallback/diagnostic-centre.jpg",
        "/demo/fallback/hospital.jpg",
      ])],
      specialties: hospital.specialties,
      services: hospital.specialties,
      address: { full: hospital.address || hospital.location, city: "Siliguri", state: "West Bengal" },
      rating: hospital.rating,
      reviewCount: hospital.reviewCount,
      verified: hospital.verified,
      open24Hours: hospital.open24Hours,
      emergencyAvailable: hospital.emergencyAvailable,
      phone: hospital.phone,
      description: hospital.description,
      beds: hospital.beds,
      doctorCount: hospital.doctors,
      dataOrigin: (hospital as { dataOrigin?: "real-local-listing" | "synthetic-demo" }).dataOrigin,
      whatsappContact: hospital.whatsappContact,
    };
  }

  if (type === "blood-bank") {
    const bloodBank = raw as any;
    const image = resolveDiscoveryImage({ id: bloodBank.id, entityType: "blood-bank", localImage: bloodBank.image });
    return {
      id: bloodBank.id,
      slug: makeSlug(bloodBank.id, bloodBank.name),
      name: bloodBank.name,
      entityType: "blood-bank",
      image: image.src,
      imageOrigin: image.origin,
      coverImage: bloodBank.coverImage ?? image.src,
      galleryImages: bloodBank.galleryImages ?? [image.src],
      specialties: bloodBank.services,
      services: bloodBank.services,
      address: bloodBank.address,
      phone: bloodBank.phone,
      rating: bloodBank.rating,
      reviewCount: bloodBank.reviewCount,
      verified: (bloodBank as { verified?: boolean }).verified ?? true,
      open24Hours: bloodBank.open24Hours,
      coordinates: bloodBank.coordinates,
      emergencyAvailable: true,
      whatsappContact: bloodBank.whatsappContact,
      dataOrigin: bloodBank.dataOrigin,
    };
  }

  if (["pet-care", "pet-shop", "pet-service"].includes(String(type))) {
    const petCare = raw as any;
    const image = resolveDiscoveryImage({ id: petCare.id, entityType: petCare.type, localImage: petCare.image });
    return {
      id: petCare.id,
      slug: makeSlug(petCare.id, petCare.name),
      name: petCare.name,
      entityType: petCare.type,
      image: image.src,
      imageOrigin: image.origin,
      specialties: petCare.services ?? [],
      services: petCare.services ?? [],
      address: petCare.address,
      phone: petCare.phone,
      verified: (petCare as { verified?: boolean }).verified ?? false,
      coverImage: petCare.image ?? image.src,
      galleryImages: [petCare.image ?? image.src, "/demo/pet-care/pet-shop-01.png", "/demo/pet-care/pet-grooming-01.png"],
      dataOrigin: petCare.dataOrigin,
      whatsappContact: petCare.whatsappContact,
    };
  }

  return null;
}
