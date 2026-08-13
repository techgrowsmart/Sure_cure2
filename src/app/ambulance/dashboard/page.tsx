"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertTriangle, Truck, Users, MapPin, Navigation, Activity, ShieldCheck, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePrototypeSession } from "@/lib/use-prototype-session";
import { ambulanceProviders } from "@/data/demo/ambulance";
import { distanceInKm } from "@/lib/geo";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import StatusBadge, { type Status } from "@/components/shared/StatusBadge";
import Avatar from "@/components/shared/Avatar";
import type { SOSRequestRecord } from "@/lib/sos/types";
import type { VehicleRecord, DispatchEvent } from "@/lib/ambulance/store";

function requestTimeLabel(createdAt: string) {
  const minutes = Math.max(0, Math.floor((Date.now() - new Date(createdAt).getTime()) / 60_000));
  return minutes < 1 ? "Just now" : `${minutes} min ago`;
}

function statusVariant(status: SOSRequestRecord["status"]): Status {
  const map: Record<SOSRequestRecord["status"], Status> = {
    new: "emergency",
    assigned: "active",
    "en-route": "active",
    completed: "completed",
    cancelled: "inactive",
  };
  return map[status];
}

function formatDistance(km?: number) {
  if (km === undefined) return "—";
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`;
}

type DashboardData = {
  metrics: {
    activeRequests: number;
    totalFleet: number;
    availableVehicles: number;
    onDutyCrew: number;
    completedToday: number;
  };
  activeRequests: SOSRequestRecord[];
  vehicles: VehicleRecord[];
  recentEvents: DispatchEvent[];
};

export default function AmbulanceDashboard() {
  const session = usePrototypeSession();
  const provider = useMemo(
    () => ambulanceProviders.find((p) => p.name === session?.name) ?? ambulanceProviders[0],
    [session],
  );
  const providerCoordinates = useMemo(
    () =>
      provider && typeof provider.latitude === "number" && typeof provider.longitude === "number"
        ? { latitude: provider.latitude, longitude: provider.longitude }
        : undefined,
    [provider],
  );

  const [data, setData] = useState<DashboardData | null>(null);
  const [working, setWorking] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const response = await fetch(`/api/ambulance/dashboard?providerId=${encodeURIComponent(provider?.id ?? "")}`, { cache: "no-store" });
      if (!response.ok) throw new Error("Failed to load dashboard");
      const payload = (await response.json()) as DashboardData;
      setData(payload);
    } catch {
      // silently keep stale data
    }
  }, [provider]);

  useEffect(() => {
    const timeout = setTimeout(load, 0);
    const interval = setInterval(load, 10000);
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [load]);

  const handleDispatch = async (request: SOSRequestRecord) => {
    if (request.status !== "assigned" || !request.assignedVehicle) return;
    setWorking(request.id);
    try {
      const response = await fetch(`/api/sos/requests/${encodeURIComponent(request.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "en-route",
          providerId: provider?.id,
          providerName: provider?.name,
          actorId: session?.email,
          actorRole: session?.role,
        }),
      });
      if (response.ok) await load();
    } finally {
      setWorking(null);
    }
  };

  const metrics = data?.metrics ?? {
    activeRequests: 0,
    totalFleet: 0,
    availableVehicles: 0,
    onDutyCrew: 0,
    completedToday: 0,
  };

  const activeRequests = data?.activeRequests ?? [];
  const vehicles = data?.vehicles ?? [];
  const events = data?.recentEvents ?? [];

  return (
    <div className="p-6">
      <PageHeader
        title={`Welcome back, ${provider?.name ?? "Ambulance Provider"}`}
        description="Real-time dispatch and fleet management overview"
        actions={
          <Button variant="primary" size="sm" className="bg-[#C93635] hover:bg-[#A82D2D] border-none" disabled>
            <AlertTriangle className="w-[14px] h-[14px] mr-2" />
            Manual Dispatch
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Panel padding="md">
          <div className="flex items-center justify-between mb-2">
            <div className="w-8 h-8 rounded-lg bg-[#FEE2E2] flex items-center justify-center">
              <Activity className="w-[18px] h-[18px] text-[#C93635]" />
            </div>
            <span className="text-[11px] text-[#C93635] font-bold bg-[#FEE2E2] px-1.5 py-0.5 rounded uppercase tracking-wider">High Priority</span>
          </div>
          <h3 className="text-[28px] font-bold text-[#141716]">{metrics.activeRequests}</h3>
          <p className="text-[13px] text-[#68645C] font-medium">Active Requests</p>
        </Panel>
        <Panel padding="md">
          <div className="flex items-center justify-between mb-2">
            <div className="w-8 h-8 rounded-lg bg-[#DCE9E6] flex items-center justify-center">
              <Truck className="w-[18px] h-[18px] text-[#173F38]" />
            </div>
            <span className="text-[11px] text-[#173F38] font-bold bg-[#DCE9E6] px-1.5 py-0.5 rounded">{metrics.availableVehicles} Units Ready</span>
          </div>
          <h3 className="text-[28px] font-bold text-[#141716]">{metrics.totalFleet}</h3>
          <p className="text-[13px] text-[#68645C] font-medium">Total Fleet Size</p>
        </Panel>
        <Panel padding="md">
          <div className="flex items-center justify-between mb-2">
            <div className="w-8 h-8 rounded-lg bg-[#DCE9E6] flex items-center justify-center">
              <Users className="w-[18px] h-[18px] text-[#173F38]" />
            </div>
            <span className="text-[11px] text-[#68645C] font-bold bg-[#F8F7F3] px-1.5 py-0.5 rounded border border-[#E9E4DA]">{metrics.onDutyCrew} On-Duty</span>
          </div>
          <h3 className="text-[28px] font-bold text-[#141716]">{metrics.onDutyCrew}</h3>
          <p className="text-[13px] text-[#68645C] font-medium">Paramedics On-Duty</p>
        </Panel>
        <Panel padding="md">
          <div className="flex items-center justify-between mb-2">
            <div className="w-8 h-8 rounded-lg bg-[#D1FAE5] flex items-center justify-center">
              <ShieldCheck className="w-[18px] h-[18px] text-[#065F46]" />
            </div>
          </div>
          <h3 className="text-[28px] font-bold text-[#141716]">{metrics.completedToday}</h3>
          <p className="text-[13px] text-[#68645C] font-medium">Completed Today</p>
        </Panel>
      </div>

      <Panel padding="lg" className="mb-8 border-l-4 border-l-[#C93635]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-[18px] font-semibold text-[#141716]">Active Emergency Requests</h2>
            <p className="text-[13px] text-[#68645C]">Real-time queue of emergency transport needs</p>
          </div>
          <Button variant="outline" size="sm" href="/ambulance/requests">View Full Dispatch Log</Button>
        </div>
        <div className="space-y-4">
          {activeRequests.map((request) => {
            const distance = request.coordinates && providerCoordinates ? distanceInKm(request.coordinates, providerCoordinates) : undefined;
            return (
              <div key={request.id} className="p-4 bg-[#F8F7F3] rounded-[12px] border border-[#E9E4DA] hover:border-[#C93635]/30 transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <Avatar name={request.patientName} size="md" className="bg-[#FEE2E2] text-[#C93635]" />
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <h3 className="font-bold text-[#141716] text-[15px]">{request.patientName}</h3>
                        <StatusBadge status={request.priority === "critical" ? "emergency" : request.priority === "urgent" ? "pending" : "active"} size="sm" />
                      </div>
                      <p className="text-[12px] text-[#68645C] font-medium">REQUEST ID: #{request.id} • {requestTimeLabel(request.createdAt)}</p>
                    </div>
                  </div>
                  <StatusBadge status={statusVariant(request.status)} size="md" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[13px] text-[#57544E]">
                      <div className="w-5 h-5 flex items-center justify-center rounded-full bg-[#FEE2E2]">
                        <MapPin className="w-[12px] h-[12px] text-[#C93635]" />
                      </div>
                      <span className="font-medium text-[#141716]">Pickup:</span>
                      <span className="truncate">{request.pickupAddress}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[13px] text-[#57544E]">
                      <div className="w-5 h-5 flex items-center justify-center rounded-full bg-[#DCE9E6]">
                        <Navigation className="w-[12px] h-[12px] text-[#173F38]" />
                      </div>
                      <span className="font-medium text-[#141716]">Dest:</span>
                      <span className="truncate">{request.destination || "To be confirmed"}</span>
                    </div>
                  </div>
                  <div className="bg-white/60 p-3 rounded-lg border border-[#E9E4DA]">
                    <p className="text-[11px] font-bold text-[#68645C] uppercase tracking-wider mb-1">Medical Brief</p>
                    <p className="text-[13px] text-[#57544E] line-clamp-1 italic">&ldquo;{request.medicalNotes || "No specific notes provided."}&rdquo;</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#E9E4DA]">
                  <div className="flex items-center gap-4 text-[12px] text-[#68645C]">
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className="w-[14px] h-[14px] text-[#065F46]" />
                      <span>Distance: {formatDistance(distance)}</span>
                    </div>
                    {request.assignedVehicle && (
                      <div className="flex items-center gap-1.5 font-bold text-[#173F38]">
                        <Truck className="w-[14px] h-[14px]" />
                        <span>{request.assignedVehicle} Assigned</span>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    {request.status === "new" && (
                      <>
                        <Button variant="primary" size="sm" className="bg-[#173F38] px-6" href={`/ambulance/requests?id=${encodeURIComponent(request.id)}`}>
                          Assign Unit
                        </Button>
                        <Button variant="outline" size="sm" className="w-9 h-9 p-0 flex items-center justify-center" href={request.patientContact ? `tel:${request.patientContact}` : undefined} disabled={!request.patientContact}>
                          <Phone className="w-[14px] h-[14px]" />
                        </Button>
                      </>
                    )}
                    {request.status === "assigned" && (
                      <Button variant="primary" size="sm" className="bg-[#065F46] px-6" onClick={() => handleDispatch(request)} disabled={working === request.id}>
                        <Navigation className="w-[14px] h-[14px] mr-2" />
                        {working === request.id ? "Dispatching..." : "Dispatch Now"}
                      </Button>
                    )}
                    {request.status === "en-route" && (
                      <Button variant="soft" size="sm" className="px-6" disabled>
                        In Progress
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Panel>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Panel padding="lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[18px] font-semibold text-[#141716]">Fleet Monitor</h2>
            <Button variant="outline" size="sm" href="/ambulance/fleet">View All Assets</Button>
          </div>
          <div className="space-y-3">
            {vehicles.map((vehicle) => (
              <div key={vehicle.id} className="flex items-center justify-between p-3 bg-[#F8F7F3] rounded-[12px] border border-[#E9E4DA] group hover:border-[#173F38] transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#DCE9E6] rounded-[10px] flex items-center justify-center">
                    <Truck className="w-[20px] h-[20px] text-[#173F38]" />
                  </div>
                  <div>
                    <p className="font-bold text-[#141716] text-[14px]">{vehicle.vehicleId}</p>
                    <p className="text-[11px] text-[#68645C] font-bold uppercase tracking-wider">{vehicle.type.toUpperCase()} • {vehicle.location}</p>
                  </div>
                </div>
                <StatusBadge status={vehicle.operationalStatus === "available" ? "active" : vehicle.operationalStatus === "en-route" || vehicle.operationalStatus === "assigned" ? "active" : "inactive"} size="sm" />
              </div>
            ))}
          </div>
        </Panel>

        <Panel padding="lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[18px] font-semibold text-[#141716]">Dispatch Activity</h2>
            <Button variant="outline" size="sm" href="/ambulance/crew">Shift Schedule</Button>
          </div>
          <div className="space-y-4">
            {events.map((item) => {
              const time = requestTimeLabel(item.createdAt);
              const label = item.eventType.replace(/-/g, " ");
              return (
                <div key={item.id} className="flex items-center gap-3">
                  <div className={cn(
                    "w-2 h-2 rounded-full",
                    item.eventType === "dispatched" ? "bg-[#173F38]" :
                    item.eventType === "vehicle-assigned" ? "bg-[#FEF3C7]" :
                    item.eventType === "completed" ? "bg-[#D1FAE5]" : "bg-[#68645C]"
                  )}></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] text-[#141716] font-medium capitalize">{label}: <span className="font-bold">{item.vehicleId}</span></p>
                    <p className="text-[11px] text-[#68645C]">{time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>

      <Panel padding="lg">
        <h2 className="text-[18px] font-semibold text-[#141716] mb-6">Operations Quick Links</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Button variant="outline" href="/ambulance/requests" className="flex flex-col items-center gap-2 py-6 text-center group border-dashed hover:bg-[#DCE9E6]">
            <AlertTriangle className="w-[24px] h-[24px] text-[#68645C] group-hover:text-[#C93635]" />
            <span className="text-[13px] font-bold text-[#141716]">Requests</span>
          </Button>
          <Button variant="outline" href="/ambulance/fleet" className="flex flex-col items-center gap-2 py-6 text-center group border-dashed hover:bg-[#DCE9E6]">
            <Truck className="w-[24px] h-[24px] text-[#68645C] group-hover:text-[#173F38]" />
            <span className="text-[13px] font-bold text-[#141716]">Fleet</span>
          </Button>
          <Button variant="outline" href="/ambulance/crew" className="flex flex-col items-center gap-2 py-6 text-center group border-dashed hover:bg-[#DCE9E6]">
            <Users className="w-[24px] h-[24px] text-[#68645C] group-hover:text-[#173F38]" />
            <span className="text-[13px] font-bold text-[#141716]">Crew</span>
          </Button>
          <Button variant="outline" href="/ambulance/coverage" className="flex flex-col items-center gap-2 py-6 text-center group border-dashed hover:bg-[#DCE9E6]">
            <MapPin className="w-[24px] h-[24px] text-[#68645C] group-hover:text-[#173F38]" />
            <span className="text-[13px] font-bold text-[#141716]">Coverage</span>
          </Button>
        </div>
      </Panel>
    </div>
  );
}
