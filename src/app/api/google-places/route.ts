import { NextRequest, NextResponse } from "next/server";
import { petCareBusinesses } from "@/data/local/siliguri/petCare";
import { veterinaryProviders } from "@/data/local/siliguri/veterinary";
import { formatAddress } from "@/lib/address";
import type { GooglePlaceEnrichment, GooglePhotoAttribution } from "@/lib/google-places/types";
import { getGooglePlacesApiKey, isGooglePlacesConfigured } from "@/lib/google-places/config";

export const dynamic = "force-dynamic";

type SearchTarget = { id: string; name: string; address: { city: string; state: string; full?: string; area?: string } };

interface GooglePlace {
  id?: string;
  displayName?: { text?: string };
  formattedAddress?: string;
  nationalPhoneNumber?: string;
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  photos?: Array<{ name?: string; authorAttributions?: GooglePhotoAttribution[] }>;
}

async function findPlace(target: SearchTarget, apiKey: string): Promise<GooglePlaceEnrichment | null> {
  const response = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask": [
        "places.id",
        "places.displayName",
        "places.formattedAddress",
        "places.nationalPhoneNumber",
        "places.rating",
        "places.userRatingCount",
        "places.googleMapsUri",
        "places.photos",
      ].join(","),
    },
    body: JSON.stringify({
      textQuery: `${target.name}, ${formatAddress(target.address)}, India`,
      languageCode: "en",
      regionCode: "IN",
      pageSize: 1,
    }),
    cache: "no-store",
  });

  if (!response.ok) return null;
  const result = (await response.json()) as { places?: GooglePlace[] };
  const place = result.places?.[0];
  if (!place?.id || !place.displayName?.text || !place.formattedAddress || !place.googleMapsUri) return null;

  const photo = place.photos?.[0];
  return {
    localId: target.id,
    placeId: place.id,
    name: place.displayName.text,
    formattedAddress: place.formattedAddress,
    phone: place.nationalPhoneNumber,
    rating: place.rating,
    reviewCount: place.userRatingCount,
    googleMapsUri: place.googleMapsUri,
    photoUrl: photo?.name ? `/api/google-places/photo?name=${encodeURIComponent(photo.name)}` : undefined,
    photoAttributions: photo?.authorAttributions ?? [],
  };
}

export async function GET(request: NextRequest) {
  const collection = request.nextUrl.searchParams.get("collection");
  const targets: SearchTarget[] | null =
    collection === "veterinary" ? veterinaryProviders : collection === "pet-care" ? petCareBusinesses : null;

  if (!targets) {
    return NextResponse.json({ configured: isGooglePlacesConfigured(), places: [] }, { status: 400 });
  }

  const apiKey = getGooglePlacesApiKey();
  if (!apiKey) {
    return NextResponse.json({ configured: false, places: [] }, { headers: { "Cache-Control": "private, no-store, max-age=0" } });
  }

  const settled = await Promise.allSettled(targets.map((target) => findPlace(target, apiKey)));
  const places = settled.flatMap((item) => (item.status === "fulfilled" && item.value ? [item.value] : []));

  return NextResponse.json(
    { configured: true, places },
    { headers: { "Cache-Control": "private, no-store, max-age=0", "X-Robots-Tag": "noindex" } },
  );
}
