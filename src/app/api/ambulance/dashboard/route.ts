import { NextResponse } from "next/server";
import { requireSessionUser } from "@/modules/auth/server";

export async function GET() {
  const { user } = await requireSessionUser();
  // Mock dashboard data
  return NextResponse.json({
    metrics: { activeRequests: 0, totalFleet: 0, availableVehicles: 0, onDutyCrew: 0, completedToday: 0 },
    activeRequests: [],
    vehicles: [],
    recentEvents: [],
  }, { headers: { "Cache-Control": "no-store" } });
}
