import type { PatientLocation } from "@/types/patient";
import { MANUAL_LOCATIONS, findNearestKnownLocation, toPatientLocation } from "./locations";

export interface GeocodingError {
  type: "permission-denied" | "unavailable" | "timeout" | "not-found" | "unknown";
  message: string;
}

function normalizeQuery(query: string) {
  return query.trim().toLowerCase().replace(/\s+/g, " ");
}

function entryMatches(entry: typeof MANUAL_LOCATIONS[number], query: string) {
  const q = normalizeQuery(query);
  if (entry.postalCodes?.some((pin) => q === pin)) return true;
  return normalizeQuery(entry.label).includes(q) ||
    normalizeQuery(entry.city).includes(q) ||
    normalizeQuery(`${entry.city} ${entry.state}`).includes(q);
}

export async function reverseGeocodeCoordinates(
  latitude: number,
  longitude: number,
): Promise<PatientLocation> {
  const nearest = findNearestKnownLocation(latitude, longitude);
  const now = new Date().toISOString();
  return {
    latitude,
    longitude,
    city: nearest.city,
    state: nearest.state,
    country: nearest.country,
    formattedLabel: nearest.label,
    source: "device",
    updatedAt: now,
  };
}

export async function searchLocations(query: string): Promise<PatientLocation[]> {
  const q = normalizeQuery(query);
  if (!q) return [];
  const matches = MANUAL_LOCATIONS.filter((entry) => entryMatches(entry, q));
  return matches.map((entry) => toPatientLocation(entry, "manual"));
}

export async function resolveLocationByPostalCode(pin: string): Promise<PatientLocation | undefined> {
  const clean = pin.trim();
  const entry = MANUAL_LOCATIONS.find((loc) => loc.postalCodes?.includes(clean));
  return entry ? toPatientLocation(entry, "manual") : undefined;
}

export function buildFallbackLocation(): PatientLocation {
  const fallback = MANUAL_LOCATIONS[0];
  return toPatientLocation(fallback, "fallback");
}
