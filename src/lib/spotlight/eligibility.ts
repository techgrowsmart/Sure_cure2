import { demoData } from "@/data/demo";
import { SpotlightSubscription } from "@/types/spotlight";

export interface DoctorEligibility {
  id: string;
  name: string;
  verified: boolean;
  public: boolean;
  image?: string;
  specialty: string;
  facility: string;
  consultationFee?: number;
  nextAvailableSlot?: string;
  rating: number;
  reviewCount: number;
  suspended: boolean;
}

export interface VendorEligibility {
  id: string;
  name: string;
  type: string;
  verified: boolean;
  public: boolean;
  image?: string;
  location: string;
  specialties: string[];
  emergencyAvailable?: boolean;
  open24Hours?: boolean;
  services: string[];
  suspended: boolean;
}

export interface VeterinarianEligibility {
  id: string;
  name: string;
  verified: boolean;
  public: boolean;
  image?: string;
  clinic: string;
  specialty: string;
  address: { area?: string; city: string; state: string };
  animalTypes: string[];
  services: string[];
  emergencyAvailable?: boolean;
  open24Hours?: boolean;
  suspended: boolean;
}

interface VendorLike {
  id: string;
  name: string;
  type?: string;
  typeId?: string;
  image?: string;
  address?: string | { full?: string; line1?: string; area?: string; city?: string; state?: string };
  location?: string;
  verified?: boolean;
  source?: { lastVerifiedAt?: string };
  specialties?: string[];
  services?: string[];
  emergencyAvailable?: boolean;
  open24Hours?: boolean;
}

export function getDoctorEligibility(doctorId: string): DoctorEligibility | null {
  const doctor = demoData.doctors.find((d) => d.id === doctorId);
  if (!doctor) return null;
  return {
    id: doctor.id,
    name: doctor.name,
    verified: doctor.verified ?? false,
    public: true,
    image: doctor.image,
    specialty: doctor.specialty,
    facility: doctor.facility,
    consultationFee: doctor.consultationFee,
    nextAvailableSlot: doctor.nextAvailableSlot,
    rating: doctor.rating,
    reviewCount: doctor.reviewCount,
    suspended: false,
  };
}

export function getVendorEligibility(vendorId: string): VendorEligibility | null {
  const raw = [
    ...demoData.hospitals,
    ...demoData.bloodBanks,
    ...demoData.pharmacies,
    ...demoData.petCare,
  ].find((item) => item.id === vendorId) as unknown as VendorLike | undefined;
  if (!raw) return null;

  const address =
    typeof raw.address === "string"
      ? raw.address
      : raw.address?.full ??
        [raw.address?.line1, raw.address?.area, raw.address?.city, raw.address?.state].filter(Boolean).join(", ");

  const location = typeof raw.location === "string" ? raw.location : address ?? "";

  return {
    id: raw.id,
    name: raw.name,
    type: raw.typeId ?? raw.type ?? "vendor",
    verified: raw.verified ?? !!raw.source?.lastVerifiedAt,
    public: true,
    image: raw.image,
    location,
    specialties: Array.isArray(raw.specialties) ? raw.specialties : raw.services ?? [],
    emergencyAvailable: raw.emergencyAvailable ?? false,
    open24Hours: raw.open24Hours ?? false,
    services: Array.isArray(raw.services) ? raw.services : [],
    suspended: false,
  };
}

export function getVeterinarianEligibility(vetId: string): VeterinarianEligibility | null {
  const vet = demoData.veterinary.find((v) => v.id === vetId);
  if (!vet) return null;
  return {
    id: vet.id,
    name: vet.name,
    verified: vet.verified ?? true,
    public: true,
    image: vet.image,
    clinic: vet.clinicName ?? "",
    specialty: vet.specializationIds[0] ?? "",
    address: { area: vet.address.area, city: vet.address.city, state: vet.address.state },
    animalTypes: vet.animalTypeIds,
    services: vet.serviceTypeIds,
    emergencyAvailable: vet.emergencyAvailable,
    open24Hours: vet.open24Hours,
    suspended: false,
  };
}

export function isDoctorEligible(subscription: SpotlightSubscription): boolean {
  const doctor = getDoctorEligibility(subscription.subjectId);
  if (!doctor) return false;
  return (
    subscription.status === "active" &&
    subscription.moderationStatus !== "rejected" &&
    doctor.verified &&
    doctor.public &&
    !doctor.suspended &&
    !!doctor.name &&
    !!doctor.specialty &&
    !!doctor.image
  );
}

export function isVendorEligible(subscription: SpotlightSubscription): boolean {
  const vendor = getVendorEligibility(subscription.subjectId);
  if (!vendor) return false;
  return (
    subscription.status === "active" &&
    subscription.moderationStatus !== "rejected" &&
    vendor.verified &&
    vendor.public &&
    !vendor.suspended &&
    !!vendor.name &&
    !!vendor.type
  );
}

export function isVeterinarianEligible(subscription: SpotlightSubscription): boolean {
  const vet = getVeterinarianEligibility(subscription.subjectId);
  if (!vet) return false;
  return (
    subscription.status === "active" &&
    subscription.moderationStatus !== "rejected" &&
    vet.verified &&
    vet.public &&
    !vet.suspended &&
    !!vet.name &&
    !!vet.specialty
  );
}
