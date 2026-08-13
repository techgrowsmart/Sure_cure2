import type { PatientLocation } from "@/types/patient";

export interface ManualLocationEntry {
  id: string;
  label: string;
  city: string;
  state: string;
  country: string;
  postalCodes?: string[];
  latitude: number;
  longitude: number;
}

export const MANUAL_LOCATIONS: ManualLocationEntry[] = [
  {
    id: "siliguri-wb",
    label: "Siliguri, West Bengal",
    city: "Siliguri",
    state: "West Bengal",
    country: "India",
    postalCodes: ["734001", "734002", "734003", "734004", "734005", "734006", "734010", "734011", "734429"],
    latitude: 26.7271,
    longitude: 88.3953,
  },
  {
    id: "mumbai-mh",
    label: "Mumbai, Maharashtra",
    city: "Mumbai",
    state: "Maharashtra",
    country: "India",
    postalCodes: ["400001", "400002", "400003", "400004", "400005", "400006", "400007", "400008"],
    latitude: 19.076,
    longitude: 72.8777,
  },
  {
    id: "delhi-dl",
    label: "Delhi, Delhi",
    city: "Delhi",
    state: "Delhi",
    country: "India",
    postalCodes: ["110001", "110002", "110003", "110004", "110005", "110006", "110007", "110008", "110009", "110010"],
    latitude: 28.6139,
    longitude: 77.209,
  },
  {
    id: "kolkata-wb",
    label: "Kolkata, West Bengal",
    city: "Kolkata",
    state: "West Bengal",
    country: "India",
    postalCodes: ["700001", "700002", "700003", "700004", "700005", "700006", "700007", "700008"],
    latitude: 22.5726,
    longitude: 88.3639,
  },
  {
    id: "bangalore-ka",
    label: "Bangalore, Karnataka",
    city: "Bangalore",
    state: "Karnataka",
    country: "India",
    postalCodes: ["560001", "560002", "560003", "560004", "560005", "560006", "560007", "560008"],
    latitude: 12.9716,
    longitude: 77.5946,
  },
];

export function toPatientLocation(
  entry: ManualLocationEntry,
  source: PatientLocation["source"],
  accuracyMeters?: number,
): PatientLocation {
  const now = new Date().toISOString();
  return {
    latitude: entry.latitude,
    longitude: entry.longitude,
    accuracyMeters,
    city: entry.city,
    state: entry.state,
    country: entry.country,
    formattedLabel: entry.label,
    source,
    updatedAt: now,
  };
}

export function findNearestKnownLocation(latitude: number, longitude: number): ManualLocationEntry {
  let nearest = MANUAL_LOCATIONS[0];
  let best = Infinity;
  for (const loc of MANUAL_LOCATIONS) {
    const d = Math.sqrt((loc.latitude - latitude) ** 2 + (loc.longitude - longitude) ** 2);
    if (d < best) {
      best = d;
      nearest = loc;
    }
  }
  return nearest;
}
