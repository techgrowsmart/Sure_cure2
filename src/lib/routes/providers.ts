export interface RoutableProvider {
  id: string;
  slug?: string;
  name?: string;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]+/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function routableSegment(provider: RoutableProvider): string {
  // Directory projections do not all carry the canonical database slug. The
  // canonical ID is always resolvable by the shared Prisma profile repository;
  // an invented name slug is not.
  const fallback = provider.slug ?? provider.id;
  return encodeURIComponent(fallback || provider.id);
}

export function getPatientProviderProfileRoute(provider: RoutableProvider, _from?: string): string {
  return getPublicProviderProfileRoute(provider);
}

export function getPatientProviderProfileRouteById(providerId: string, _from?: string): string {
  return getPublicProviderProfileRouteById(providerId);
}

export function getPatientFacilityProfileRoute(provider: RoutableProvider, _from?: string): string {
  return getPublicProviderProfileRoute(provider);
}

export function getPatientFacilityProfileRouteById(providerId: string, _from?: string): string {
  return getPublicProviderProfileRouteById(providerId);
}

export function getPatientPetBusinessRoute(provider: RoutableProvider, _from = "pet-care"): string {
  return getPublicProviderProfileRoute(provider);
}

export function getPublicProviderProfileRoute(provider: RoutableProvider): string {
  return `/providers/${routableSegment(provider)}`;
}

export function getPublicProviderProfileRouteById(providerId: string): string {
  return `/providers/${encodeURIComponent(providerId)}`;
}

// Legacy aliases for existing imports.
export function getProviderProfileRoute(provider: RoutableProvider): string {
  return getPublicProviderProfileRoute(provider);
}

export function getProviderProfileRouteById(providerId: string): string {
  return getPublicProviderProfileRouteById(providerId);
}
