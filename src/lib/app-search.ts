export type SearchKind = "hospital" | "lab" | "doctor" | "registered-provider" | "medical-category" | "veterinarian" | "pet-care" | "blood-bank" | "pharmacy" | "ambulance";

export interface AppSearchResult {
  id: string;
  name: string;
  kind: SearchKind;
  description: string;
  meta: string;
  image?: string;
  href?: string;
  keywords: string;
  group?: "Providers" | "Facilities" | "Medical Categories" | "Veterinary" | "Pet Care" | "Blood Bank";
  score?: number;
}

export async function searchDatabase(query: string, kind = "all"): Promise<AppSearchResult[]> {
  if (query.trim().length < 2) return [];
  const response = await fetch(`/api/search?q=${encodeURIComponent(query.trim())}&kind=${encodeURIComponent(kind)}`, { credentials: "same-origin", cache: "no-store" });
  if (!response.ok) return [];
  const payload = await response.json() as { items?: AppSearchResult[] };
  return payload.items ?? [];
}
