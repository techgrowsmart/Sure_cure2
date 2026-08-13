import "server-only";
import type { Provider } from "@/types";
import { mockDoctors } from "@/data/mockDoctors";

// Database functionality removed - using mock data only
export async function listDoctorsFromDatabase(limit = 60, offset = 0): Promise<Provider[]> {
  return mockDoctors.slice(offset, offset + limit);
}
