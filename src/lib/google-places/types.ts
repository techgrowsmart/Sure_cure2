export interface GooglePhotoAttribution {
  displayName: string;
  uri?: string;
  photoUri?: string;
}

export interface GooglePlaceEnrichment {
  localId: string;
  placeId: string;
  name: string;
  formattedAddress: string;
  phone?: string;
  rating?: number;
  reviewCount?: number;
  googleMapsUri: string;
  photoUrl?: string;
  photoAttributions: GooglePhotoAttribution[];
}

export interface GooglePlacesResponse {
  configured: boolean;
  places: GooglePlaceEnrichment[];
  message?: string;
}
