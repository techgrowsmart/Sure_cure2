"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertTriangle, Truck, Navigation, Check, Phone, MapPin, ShieldCheck, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePrototypeSession } from "@/lib/use-prototype-session";
import { ambulanceProviders } from "@/data/demo/ambulance";
import { distanceInKm } from "@/lib/geo";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import StatusBadge, { type Status } from "@/components/shared/StatusBadge";
import FilterChip from "@/components/shared/FilterChip";
import SearchBar from "@/components/shared/SearchBar";
import Avatar from "@/components/shared/Avatar";
import Dialog from "@/components/shared/Dialog";
import type { VehicleRecord } from "@/lib/ambulance/store";
import type { SOSRequestRecord } from "@/lib/sos/types";

function requestTimeLabel(createdAt: string) {
  const minutes = Math.max(0, Math.floor((Date.now() - new Date(createdAt).getTime()) / 60_000));
  return minutes < 1 ? "Just now" : `${minutes} min ago`;
}

function formatDistance(km?: number) {
  if (km === undefined) return "—";
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`;
}

type DispatchStatus = "new" | "assigned" | "en-route" | "completed" | "cancelled";

type DispatchRequest = {
  id: string;
  patientName: string;
  patientContact: string;
  pickup: string;
  destination: string;
  distance: string;
  priority: "critical" | "urgent" | "routine";
  status: DispatchStatus;
  requestTime: string;
  assignedVehicle?: string;
  medicalNotes?: string;
};

function statusVariant(status: DispatchStatus): Status {
  const map: Record<DispatchStatus, Status> = {
    new: "emergency",
    assigned: "active",
    "en-route": "active",
    completed: "completed",
    cancelled: "inactive",
  };
  return map[status];
}

function toDispatchRequest(item: SOSRequestRecord, providerCoordinates?: { latitude: number; longitude: number }): DispatchRequest {
  const distance =
    item.coordinates && providerCoordinates
      ? distanceInKm(item.coordinates, providerCoordinates)
      : undefined;
  return {
    id: item.id,
    patientName: item.patientName,
    patientContact: item.patientContact,
    pickup: item.pickupAddress,
    destination: item.destination || "Destination to be confirmed",
    distance: formatDistance(distance),
    priority: item.priority,
    status: item.status,
    requestTime: requestTimeLabel(item.createdAt),
    assignedVehicle: item.assignedVehicle,
    medicalNotes: item.medicalNotes,
  };
}

export default function AmbulanceRequestsPage() {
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

  const [activeFilter, setActiveFilter] = useState("all");
  const [requests, setRequests] = useState<DispatchRequest[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [assignModal, setAssignModal] = useState<{ requestId: string; vehicles: VehicleRecord[] } | null>(null);
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(null);
  const [working, setWorking] = useState(false);

  const filters = ["all", "new", "assigned", "en-route", "completed", "cancelled"];

  const load = useCallback(async () => {
    setError(null);
    try {
      const response = await fetch("/api/sos/requests", { cache: "no-store" });
      if (!response.ok) throw new Error("Unable to load SOS requests");
      const payload = (await response.json()) as { requests: SOSRequestRecord[] };
      setRequests(payload.requests.map((r) => toDispatchRequest(r, providerCoordinates)));
    } catch {
      setError("Unable to load SOS requests");
    }
  }, [providerCoordinates]);

  useEffect(() => {
    const timeout = setTimeout(load, 0);
    const interval = setInterval(load, 5000);
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [load]);

  const runOperation = async (requestId: string, status: "assigned" | "en-route" | "completed", vehicleId?: string) => {
    setWorking(true);
    setError(null);
    try {
      const response = await fetch(`/api/sos/requests/${encodeURIComponent(requestId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          vehicleId,
          providerId: provider?.id,
          providerName: provider?.name,
          actorId: session?.email,
          actorRole: session?.role,
        }),
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error || `Request failed: ${response.statusText}`);
      }
      const payload = (await response.json()) as { request: SOSRequestRecord };
      setRequests((prev) => prev.map((r) => (r.id === requestId ? toDispatchRequest(payload.request, providerCoordinates) : r)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Operation failed");
    } finally {
      setWorking(false);
    }
  };

  const openAssign = async (requestId: string) => {
    setError(null);
    try {
      const response = await fetch(`/api/ambulance/vehicles?providerId=${encodeURIComponent(provider?.id ?? "")}&availableOnly=true`, { cache: "no-store" });
      if (!response.ok) throw new Error("Unable to load vehicles");
      const payload = (await response.json()) as { vehicles: VehicleRecord[] };
      if (payload.vehicles.length === 0) {
        setError("No verified, available ambulances.");
        return;
      }
      setAssignModal({ requestId, vehicles: payload.vehicles });
      setSelectedVehicleId(payload.vehicles[0]?.id ?? null);
    } catch {
      setError("Unable to load vehicles");
    }
  };

  const confirmAssign = async () => {
    if (!assignModal || !selectedVehicleId) return;
    await runOperation(assignModal.requestId, "assigned", selectedVehicleId);
    setAssignModal(null);
  };

  const filteredRequests = activeFilter === "all" ? requests : requests.filter((r) => r.status === activeFilter);

  return (
    <div className="p-6">
      <PageHeader
        title="Dispatch Log"
        description="Monitor and manage active emergency transport requests"
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Export CSV</Button>
            <Button variant="primary" size="sm" className="bg-[#C93635] hover:bg-[#A82D2D] border-none" disabled>
              <AlertTriangle className="w-[14px] h-[14px] mr-2" />
              Manual Dispatch
            </Button>
          </div>
        }
      />

      <div className="mb-6">
        <SearchBar placeholder="Search by patient, request ID, pickup, or destination..." />
      </div>

      {error && (
        <div className="mb-4 rounded-[10px] border border-[#E8B9B8] bg-[#FFF4F3] px-3 py-2 text-[12px] text-[#A52B2A]">{error}</div>
      )}

      <div className="mb-6 flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <FilterChip key={filter} active={activeFilter === filter} size="md" onClick={() => setActiveFilter(filter)}>
              {filter.replace("-", " ").charAt(0).toUpperCase() + filter.replace("-", " ").slice(1)}
            </FilterChip>
          ))}
        </div>
        <div className="text-[13px] text-[#68645C]">
          Total Requests: <strong>{requests.length}</strong>
        </div>
      </div>

      <div className="space-y-4">
        {filteredRequests.map((request) => (
          <div
            key={request.id}
            className={cn(
              "bg-white rounded-[12px] border border-[#C8CAC5] overflow-hidden hover:shadow-md transition-all group",
              request.priority === "critical" ? "border-l-4 border-l-[#C93635]" : ""
            )}
          >
            <div className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <Avatar name={request.patientName} size="md" className={request.priority === "critical" ? "bg-[#FEE2E2] text-[#C93635]" : ""} />
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="font-bold text-[#141716] text-[16px] group-hover:text-[#173F38] transition-colors">{request.patientName}</h3>
                      <StatusBadge status={request.priority === "critical" ? "emergency" : request.priority === "urgent" ? "pending" : "active"} size="sm" />
                    </div>
                    <p className="text-[12px] text-[#68645C] font-medium uppercase tracking-wider">REQUEST ID: #{request.id} • {request.requestTime}</p>
                  </div>
                </div>
                <StatusBadge status={statusVariant(request.status)} size="md" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <div className="lg:col-span-2 space-y-3">
                  <div className="flex items-center gap-3 text-[13px] text-[#57544E]">
                    <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#F8F7F3] border border-[#E9E4DA]">
                      <MapPin className="w-[14px] h-[14px] text-[#C93635]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] text-[#68645C] font-bold uppercase tracking-wider mb-0.5">Pickup Location</p>
                      <p className="font-medium text-[#141716] truncate">{request.pickup}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-[13px] text-[#57544E]">
                    <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#F8F7F3] border border-[#E9E4DA]">
                      <Navigation className="w-[14px] h-[14px] text-[#173F38]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] text-[#68645C] font-bold uppercase tracking-wider mb-0.5">Destination</p>
                      <p className="font-medium text-[#141716] truncate">{request.destination}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-[#F8F7F3] p-3 rounded-[12px] border border-[#E9E4DA]">
                  <p className="text-[11px] font-bold text-[#68645C] uppercase tracking-wider mb-1">Medical Brief</p>
                  <p className="text-[13px] text-[#57544E] leading-relaxed italic">&ldquo;{request.medicalNotes || "No specific notes provided."}&rdquo;</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#F0EFEA]">
                <div className="flex items-center gap-6 text-[12px] text-[#68645C] font-medium">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-[14px] h-[14px] text-[#065F46]" />
                    <span>Distance: {request.distance}</span>
                  </div>
                  {request.assignedVehicle && (
                    <div className="flex items-center gap-1.5 font-bold text-[#173F38]">
                      <Truck className="w-[14px] h-[14px]" />
                      <span>{request.assignedVehicle} assigned</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-2.5">
                  {request.status === "new" && (
                    <>
                      <Button variant="primary" size="md" className="px-8 bg-[#173F38]" onClick={() => openAssign(request.id)} disabled={working}>
                        Assign Unit
                      </Button>
                      <Button
                        variant="outline"
                        size="md"
                        className="w-10 h-10 p-0 flex items-center justify-center"
                        href={request.patientContact ? `tel:${request.patientContact}` : undefined}
                        disabled={!request.patientContact}
                      >
                        <Phone className="w-[16px] h-[16px]" />
                      </Button>
                    </>
                  )}
                  {request.status === "assigned" && (
                    <Button variant="primary" size="md" className="px-8 bg-[#065F46]" onClick={() => runOperation(request.id, "en-route")} disabled={working}>
                      <Navigation className="w-[16px] h-[16px] mr-2" />
                      Dispatch
                    </Button>
                  )}
                  {request.status === "en-route" && (
                    <Button variant="primary" size="md" className="px-8" onClick={() => runOperation(request.id, "completed")} disabled={working}>
                      <Check className="w-[16px] h-[16px] mr-2" />
                      Mark Completed
                    </Button>
                  )}
                  {request.status === "completed" && (
                    <Button variant="outline" size="md" disabled>
                      View Summary
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Dialog isOpen={!!assignModal} onClose={() => setAssignModal(null)} title="Select Ambulance" size="md">
        {assignModal && (
          <div className="space-y-4">
            <p className="text-[13px] text-[#68645C]">Choose a verified, available ambulance for request {assignModal.requestId}.</p>
            <div className="space-y-2">
              {assignModal.vehicles.map((v) => (
                <label
                  key={v.id}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-[10px] border p-3",
                    selectedVehicleId === v.id ? "border-[#173F38] bg-[#F2F8F6]" : "border-[#E9E4DA] hover:bg-[#F8F7F3]"
                  )}
                >
                  <input
                    type="radio"
                    name="vehicle"
                    value={v.id}
                    checked={selectedVehicleId === v.id}
                    onChange={() => setSelectedVehicleId(v.id)}
                    className="accent-[#173F38]"
                  />
                  <div>
                    <p className="font-semibold text-[#141716] text-[14px]">{v.vehicleId}</p>
                    <p className="text-[11px] text-[#68645C] uppercase tracking-wider">{v.type} • {v.location}</p>
                  </div>
                </label>
              ))}
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setAssignModal(null)} disabled={working}>
                <X className="w-[14px] h-[14px] mr-1" /> Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={confirmAssign} disabled={!selectedVehicleId || working}>
                Confirm Assignment
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
