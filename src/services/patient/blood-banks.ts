import { distanceInKm, type GeoPoint } from "@/lib/geo";
import { formatAddress } from "@/lib/address";
import type { BloodBank } from "@/types/discovery";

export interface BloodBankFilters {
  facilityTypeId?: string;
  serviceIds: string[];
  open24Hours?: boolean;
  distanceKm?: number;
  minimumRating?: number;
}

export interface BloodBankResult {
  bloodBank: BloodBank;
  distanceKm?: number;
}

export function filterBloodBanks(
  filters: BloodBankFilters,
  patientLocation?: GeoPoint,
  records: readonly BloodBank[] = [],
): BloodBankResult[] {
  return records.flatMap((bloodBank) => {
    const calculatedDistance = patientLocation && bloodBank.coordinates
      ? distanceInKm(patientLocation, bloodBank.coordinates)
      : undefined;
    const validRating = typeof bloodBank.rating === "number" && (bloodBank.reviewCount ?? 0) > 0;
    const matches =
      (!filters.facilityTypeId || bloodBank.typeId === filters.facilityTypeId) &&
      (filters.serviceIds.length === 0 || filters.serviceIds.every(service => bloodBank.services.includes(service))) &&
      (!filters.open24Hours || bloodBank.open24Hours === true) &&
      (!filters.distanceKm || (calculatedDistance !== undefined && calculatedDistance <= filters.distanceKm)) &&
      (!filters.minimumRating || (validRating && bloodBank.rating! >= filters.minimumRating));
    return matches ? [{ bloodBank, distanceKm: calculatedDistance }] : [];
  });
}

export function supportsBloodBankRatings(records: readonly BloodBank[] = []) {
  return records.some(record => typeof record.rating === "number" && (record.reviewCount ?? 0) > 0);
}

export function supportsBloodBankDistance(records: readonly BloodBank[] = []) {
  return records.some(record => Boolean(record.coordinates));
}

export function getBloodBankDirectionsUrl(bloodBank: BloodBank) {
  const destination = bloodBank.coordinates
    ? `${bloodBank.coordinates.latitude},${bloodBank.coordinates.longitude}`
    : formatAddress(bloodBank.address);
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

export function getBloodBankTelephoneUrl(phone: string) {
  const normalized = phone.trim().replace(/[^+\d]/g, "");
  return normalized ? `tel:${normalized}` : undefined;
}
