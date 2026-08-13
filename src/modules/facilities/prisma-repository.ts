import "server-only";
import type { Hospital } from "@/types";
import { mockHospitals } from "@/data/mockHospitals";

// Database functionality removed - using mock data only
export async function listFacilities(types: string[], take = 60, skip = 0): Promise<Hospital[]> {
  return mockHospitals.slice(skip, skip + take);
}
