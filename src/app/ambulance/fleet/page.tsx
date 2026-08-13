"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Truck, Wrench, Plus } from "lucide-react";
import { usePrototypeSession } from "@/lib/use-prototype-session";
import { ambulanceProviders } from "@/data/demo/ambulance";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import StatusBadge, { type Status } from "@/components/shared/StatusBadge";
import SearchBar from "@/components/shared/SearchBar";
import FilterChip from "@/components/shared/FilterChip";
import Avatar from "@/components/shared/Avatar";
import type { VehicleRecord } from "@/lib/ambulance/store";

function statusVariant(status: VehicleRecord["operationalStatus"]): Status {
  if (status === "available") return "active";
  if (status === "en-route" || status === "assigned" || status === "at-scene" || status === "transporting") return "active";
  if (status === "maintenance") return "pending";
  return "inactive";
}

export default function AmbulanceFleetPage() {
  const session = usePrototypeSession();
  const provider = useMemo(
    () => ambulanceProviders.find((p) => p.name === session?.name) ?? ambulanceProviders[0],
    [session],
  );

  const [activeFilter, setActiveFilter] = useState("all");
  const [vehicles, setVehicles] = useState<VehicleRecord[]>([]);
  const [loading, setLoading] = useState<string | null>(null);

  const filters = ["all", "als", "bls", "icu", "patient-transport", "neonatal"];

  const load = useCallback(async () => {
    const response = await fetch(`/api/ambulance/vehicles?providerId=${encodeURIComponent(provider?.id ?? "")}`, { cache: "no-store" });
    if (!response.ok) return;
    const payload = (await response.json()) as { vehicles: VehicleRecord[] };
    setVehicles(payload.vehicles);
  }, [provider]);

  useEffect(() => {
    const timeout = setTimeout(load, 0);
    const interval = setInterval(load, 10000);
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [load]);

  const setStatus = async (vehicleId: string, status: "available" | "offline" | "maintenance") => {
    setLoading(vehicleId);
    try {
      const response = await fetch(`/api/ambulance/vehicles/${encodeURIComponent(vehicleId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ operationalStatus: status }),
      });
      if (response.ok) await load();
    } finally {
      setLoading(null);
    }
  };

  const filteredFleet = activeFilter === "all" ? vehicles : vehicles.filter((v) => v.type === activeFilter);
  const availableCount = vehicles.filter((v) => v.operationalStatus === "available").length;

  return (
    <div className="p-6">
      <PageHeader
        title="Fleet Management"
        description="Monitor vehicle status, maintenance logs, and unit assignments"
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled>Maintenance Log</Button>
            <Button variant="primary" size="sm" disabled>
              <Plus className="w-[14px] h-[14px] mr-2" />
              Add New Unit
            </Button>
          </div>
        }
      />

      <div className="mb-6">
        <SearchBar placeholder="Search by vehicle ID, driver, or current location..." />
      </div>

      <div className="mb-6 flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <FilterChip
              key={filter}
              active={activeFilter === filter}
              size="md"
              onClick={() => setActiveFilter(filter)}
            >
              {filter.replace("-", " ").toUpperCase()}
            </FilterChip>
          ))}
        </div>
        <div className="text-[13px] text-[#68645C]">
          Units Ready: <strong>{availableCount}</strong> / {vehicles.length}
        </div>
      </div>

      <Panel padding="none">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F8F7F3]">
              <tr>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Unit ID & Type</th>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Driver & Crew</th>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Status</th>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Last Sync</th>
                <th className="text-right px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredFleet.map((vehicle) => (
                <tr key={vehicle.id} className="border-t border-[#E9E4DA] hover:bg-[#F8F7F3] transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#DCE9E6] rounded-[10px] flex items-center justify-center border border-[#173F38]/10">
                        <Truck className="w-[18px] h-[18px] text-[#173F38]" />
                      </div>
                      <div>
                        <p className="font-bold text-[#141716] text-[15px] group-hover:text-[#173F38] transition-colors">{vehicle.vehicleId}</p>
                        <p className="text-[11px] text-[#173F38] font-bold uppercase tracking-wider">{vehicle.type}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 mb-1">
                      <Avatar name={vehicle.driver} size="xs" />
                      <span className="text-[13px] font-medium text-[#141716]">{vehicle.driver}</span>
                    </div>
                    <div className="text-[12px] text-[#68645C] font-medium ml-8">{vehicle.crew}</div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={statusVariant(vehicle.operationalStatus)} size="sm" />
                    <p className="text-[11px] text-[#68645C] mt-1 capitalize">{vehicle.operationalStatus}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-[13px] text-[#57544E] font-medium">{vehicle.location}</div>
                    <p className="text-[11px] text-[#68645C]">{new Date(vehicle.updatedAt).toLocaleTimeString()}</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      {vehicle.operationalStatus !== "available" && (
                        <Button variant="outline" size="sm" className="h-8" onClick={() => setStatus(vehicle.id, "available")} disabled={loading === vehicle.id}>
                          Set Available
                        </Button>
                      )}
                      {vehicle.operationalStatus !== "maintenance" && (
                        <Button variant="outline" size="sm" className="h-8" onClick={() => setStatus(vehicle.id, "maintenance")} disabled={loading === vehicle.id}>
                          <Wrench className="w-[12px] h-[12px] mr-1" /> Maintenance
                        </Button>
                      )}
                      {vehicle.operationalStatus !== "offline" && (
                        <Button variant="outline" size="sm" className="h-8" onClick={() => setStatus(vehicle.id, "offline")} disabled={loading === vehicle.id}>
                          Offline
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
