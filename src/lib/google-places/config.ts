import "server-only";

export function isGooglePlacesConfigured() {
  return Boolean(process.env.GOOGLE_MAPS_API_KEY?.trim());
}

export function getGooglePlacesApiKey() {
  const key = process.env.GOOGLE_MAPS_API_KEY?.trim();
  return key || null;
}
