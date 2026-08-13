"use client";

import { useEffect, useState } from "react";
import type { GooglePlacesResponse } from "./types";

export type GooglePlaceCollection = "veterinary" | "pet-care";

export function useGooglePlaceEnrichment(collection: GooglePlaceCollection) {
  const [data, setData] = useState<GooglePlacesResponse>({ configured: true, places: [] });

  useEffect(() => {
    const controller = new AbortController();

    fetch(`/api/google-places?collection=${collection}`, { signal: controller.signal })
      .then(async (response) => {
        const body = (await response.json()) as GooglePlacesResponse;
        if (!response.ok) throw new Error(body.message || "Google Places request failed");
        setData(body);
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setData({ configured: true, places: [], message: "Live Google details are temporarily unavailable." });
      });

    return () => controller.abort();
  }, [collection]);

  return data;
}
