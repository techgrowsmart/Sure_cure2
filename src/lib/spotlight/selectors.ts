import { demoData } from "@/data/demo";
import { SpotlightSubscription, SpotlightContext } from "@/types/spotlight";
import { getSpotlightSubscriptions } from "./storage";
import { isDoctorEligible, isVeterinarianEligible, isVendorEligible, getVendorEligibility } from "./eligibility";
import { rankSpotlights } from "./ranking";

export interface DoctorSpotlightView {
  subscriptionId: string;
  doctorId: string;
  name: string;
  specialty: string;
  facility: string;
  image: string;
  rating: number;
  reviewCount: number;
  consultationFee?: number;
  nextAvailableSlot?: string;
  verified: boolean;
  medicalSystemId?: string;
  specializationId?: string;
}

export interface VendorSpotlightView {
  subscriptionId: string;
  vendorId: string;
  name: string;
  type: string;
  image: string;
  location: string;
  specialties: string[];
  services: string[];
  emergencyAvailable?: boolean;
  open24Hours?: boolean;
  verified: boolean;
}

export interface VeterinarianSpotlightView {
  subscriptionId: string;
  vetId: string;
  name: string;
  image: string;
  clinic: string;
  specialty: string;
  address: { area?: string; city: string; state: string };
  animalTypes: string[];
  services: string[];
  verified: boolean;
  rating?: number;
  reviewCount?: number;
  emergencyAvailable?: boolean;
  open24Hours?: boolean;
}

function activeSubscriptions(now = new Date().toISOString()): SpotlightSubscription[] {
  return getSpotlightSubscriptions().filter(
    (sub) => sub.status === "active" && new Date(sub.startsAt) <= new Date(now) && new Date(sub.endsAt) > new Date(now),
  );
}

export function getActiveDoctorSpotlights(context?: SpotlightContext, sessionSeed?: number): DoctorSpotlightView[] {
  const all = activeSubscriptions();
  const eligible = all.filter((sub) => sub.subjectType === "doctor" && isDoctorEligible(sub));
  const ranked = rankSpotlights(eligible, context, sessionSeed);
  const seen = new Set<string>();

  return ranked
    .map(({ subscription }): DoctorSpotlightView | null => {
      if (seen.has(subscription.subjectId)) return null;
      seen.add(subscription.subjectId);
      const doctor = demoData.doctors.find((d) => d.id === subscription.subjectId);
      if (!doctor) return null;
      return {
        subscriptionId: subscription.id,
        doctorId: doctor.id,
        name: doctor.name,
        specialty: doctor.specialty,
        facility: doctor.facility,
        image: doctor.image ?? "",
        rating: doctor.rating,
        reviewCount: doctor.reviewCount,
        consultationFee: doctor.consultationFee,
        nextAvailableSlot: doctor.nextAvailableSlot,
        verified: doctor.verified ?? false,
        medicalSystemId: doctor.medicalSystemId,
        specializationId: doctor.specializationId,
      };
    })
    .filter((view): view is DoctorSpotlightView => view !== null);
}

export function getActiveVendorSpotlights(context?: SpotlightContext, sessionSeed?: number): VendorSpotlightView[] {
  const all = activeSubscriptions();
  const eligible = all.filter((sub) => sub.subjectType === "vendor" && isVendorEligible(sub));
  const ranked = rankSpotlights(eligible, context, sessionSeed);
  const seen = new Set<string>();

  return ranked
    .map(({ subscription }): VendorSpotlightView | null => {
      if (seen.has(subscription.subjectId)) return null;
      seen.add(subscription.subjectId);
      const vendor = getVendorEligibility(subscription.subjectId);
      if (!vendor) return null;
      return {
        subscriptionId: subscription.id,
        vendorId: vendor.id,
        name: vendor.name,
        type: vendor.type,
        image: vendor.image ?? "",
        location: vendor.location,
        specialties: vendor.specialties,
        services: vendor.services,
        emergencyAvailable: vendor.emergencyAvailable,
        open24Hours: vendor.open24Hours,
        verified: vendor.verified,
      };
    })
    .filter((view): view is VendorSpotlightView => view !== null);
}

export function getActiveVeterinarianSpotlights(context?: SpotlightContext, sessionSeed?: number): VeterinarianSpotlightView[] {
  const all = activeSubscriptions();
  const eligible = all.filter((sub) => sub.subjectType === "veterinarian" && isVeterinarianEligible(sub));
  const ranked = rankSpotlights(eligible, context, sessionSeed);
  const seen = new Set<string>();

  return ranked
    .map(({ subscription }): VeterinarianSpotlightView | null => {
      if (seen.has(subscription.subjectId)) return null;
      seen.add(subscription.subjectId);
      const vet = demoData.veterinary.find((v) => v.id === subscription.subjectId);
      if (!vet) return null;
      return {
        subscriptionId: subscription.id,
        vetId: vet.id,
        name: vet.name,
        image: vet.image ?? "",
        clinic: vet.clinicName ?? "",
        specialty: vet.specializationIds[0] ?? "",
        address: { area: vet.address.area, city: vet.address.city, state: vet.address.state },
        animalTypes: vet.animalTypeIds,
        services: vet.serviceTypeIds,
        verified: vet.verified ?? true,
        rating: vet.rating,
        reviewCount: vet.reviewCount,
        emergencyAvailable: vet.emergencyAvailable,
        open24Hours: vet.open24Hours,
      };
    })
    .filter((view): view is VeterinarianSpotlightView => view !== null);
}
