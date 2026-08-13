import "server-only";
// Database functionality removed - using mock data only
// These functions now return empty arrays as we use mock data from src/data

export async function getOrganizationDirectory(kind: string) {
  return [];
}

export async function getVeterinaryDirectory() {
  return [];
}
