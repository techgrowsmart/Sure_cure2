import "server-only";
import { getSafeRuntimeStatus } from "@/lib/env";

// Database functionality removed - mock readiness check
export async function getRuntimeReadiness() {
  const configuration = getSafeRuntimeStatus();
  const unavailable = [...configuration.issues];
  // Skip database and redis checks in mock mode
  return { ready: true, issues: [] };
}
