"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, Truck } from "lucide-react";
import { usePrototypeSession } from "@/lib/use-prototype-session";
import { ambulanceProviders } from "@/data/demo/ambulance";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import StatusBadge, { type Status } from "@/components/shared/StatusBadge";
import SearchBar from "@/components/shared/SearchBar";
import FilterChip from "@/components/shared/FilterChip";
import Avatar from "@/components/shared/Avatar";
import type { CrewRecord } from "@/lib/ambulance/store";

function statusVariant(status: CrewRecord["availabilityStatus"], requestId?: string): Status {
  if (requestId) return "active";
  if (status === "on-duty") return "active";
  if (status === "on-trip") return "active";
  return "inactive";
}

export default function AmbulanceCrewPage() {
  const session = usePrototypeSession();
  const provider = useMemo(
    () => ambulanceProviders.find((p) => p.name === session?.name) ?? ambulanceProviders[0],
    [session],
  );

  const [activeFilter, setActiveFilter] = useState("all");
  const [crew, setCrew] = useState<CrewRecord[]>([]);
  const [loading, setLoading] = useState<string | null>(null);

  const filters = ["all", "driver", "paramedic", "emt", "nurse", "doctor"];

  const load = useCallback(async () => {
    const response = await fetch(`/api/ambulance/crew?providerId=${encodeURIComponent(provider?.id ?? "")}`, { cache: "no-store" });
    if (!response.ok) return;
    const payload = (await response.json()) as { crew: CrewRecord[] };
    setCrew(payload.crew);
  }, [provider]);

  useEffect(() => {
    const timeout = setTimeout(load, 0);
    const interval = setInterval(load, 10000);
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [load]);

  const toggleStatus = async (crewId: string, next: "on-duty" | "off-duty") => {
    setLoading(crewId);
    try {
      const response = await fetch(`/api/ambulance/crew/${encodeURIComponent(crewId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ availabilityStatus: next }),
      });
      if (response.ok) await load();
    } finally {
      setLoading(null);
    }
  };

  const filteredCrew = activeFilter === "all" ? crew : crew.filter((c) => c.role === activeFilter);
  const onDutyCount = crew.filter((c) => c.availabilityStatus !== "off-duty").length;

  return (
    <div className="p-6">
      <PageHeader
        title="Crew Management"
        description="Monitor staff availability, shift assignments, and live statuses"
        actions={
          <Button variant="primary" size="sm" disabled>
            <Plus className="w-[14px] h-[14px] mr-2" />
            Add Crew Member
          </Button>
        }
      />

      <div className="mb-6">
        <SearchBar placeholder="Search by name, role, or unit ID..." />
      </div>

      <div className="mb-6 flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <FilterChip key={filter} active={activeFilter === filter} size="md" onClick={() => setActiveFilter(filter)}>
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </FilterChip>
          ))}
        </div>
        <div className="text-[13px] text-[#68645C]">
          On-Duty Staff: <strong>{onDutyCount}</strong>
        </div>
      </div>

      <Panel padding="none">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F8F7F3]">
              <tr>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Crew Member</th>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Role & Unit</th>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Shift Schedule</th>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Current Status</th>
                <th className="text-right px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCrew.map((c) => (
                <tr key={c.id} className="border-t border-[#E9E4DA] hover:bg-[#F8F7F3] transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={c.name} size="md" />
                      <div>
                        <span className="font-bold text-[#141716] text-[15px] group-hover:text-[#173F38] transition-colors">{c.name}</span>
                        <p className="text-[11px] text-[#68645C]">ID: {c.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-[13px] font-medium text-[#141716] capitalize">{c.role}</div>
                    <div className="flex items-center gap-1.5 text-[12px] text-[#173F38] font-bold">
                      <Truck className="w-[12px] h-[12px]" />
                      <span>{c.assignedVehicle ?? "—"}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[13px] text-[#57544E] font-medium">
                    {c.shiftStart && c.shiftEnd ? `${new Date(c.shiftStart).toLocaleTimeString()} - ${new Date(c.shiftEnd).toLocaleTimeString()}` : "—"}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={statusVariant(c.availabilityStatus, c.currentRequestId)} size="sm" />
                    <p className="text-[11px] text-[#68645C] mt-1 capitalize">{c.currentRequestId ? "on trip" : c.availabilityStatus}</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      {c.currentRequestId ? (
                        <Button variant="outline" size="sm" disabled>On Trip</Button>
                      ) : c.availabilityStatus === "off-duty" ? (
                        <Button variant="primary" size="sm" className="bg-[#173F38]" onClick={() => toggleStatus(c.id, "on-duty")} disabled={loading === c.id}>
                          Mark On-Duty
                        </Button>
                      ) : (
                        <Button variant="outline" size="sm" onClick={() => toggleStatus(c.id, "off-duty")} disabled={loading === c.id}>
                          Mark Off-Duty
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
