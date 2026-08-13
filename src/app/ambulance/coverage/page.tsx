"use client";

import { useMemo } from "react";
import { MapPin, Building2, AlertTriangle, Globe, Navigation, ShieldCheck, Filter } from "lucide-react";
import { usePrototypeSession } from "@/lib/use-prototype-session";
import { ambulanceProviders } from "@/data/demo/ambulance";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import StatusBadge from "@/components/shared/StatusBadge";
import HybridMap from "@/components/shared/maps/HybridMap";

export default function AmbulanceCoveragePage() {
  const session = usePrototypeSession();
  const provider = useMemo(
    () => ambulanceProviders.find((p) => p.name === session?.name) ?? ambulanceProviders[0],
    [session],
  );

  const zones = provider?.coverage.map((name, index) => ({
    id: index,
    name,
    radius: "—",
    hospitals: "—",
    status: "active" as const,
    base: provider.name,
  })) ?? [];

  return (
    <div className="p-6">
      <PageHeader
        title="Territory Coverage"
        description="Monitor and manage service areas, response zones, and facility partnerships"
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled>Download KML</Button>
            <Button variant="primary" size="sm" disabled>
              <MapPin className="w-[14px] h-[14px] mr-2" />
              Add New Zone
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Panel padding="lg" className="lg:col-span-1 border-l-4 border-l-[#173F38]">
          <h2 className="text-[16px] font-bold text-[#141716] mb-6 uppercase tracking-wider">Service Overview</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-[#F8F7F3] rounded-[12px] border border-[#E9E4DA]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#DCE9E6] flex items-center justify-center">
                  <Globe className="w-[18px] h-[18px] text-[#173F38]" />
                </div>
                <span className="text-[13px] font-bold text-[#141716]">Total Radius</span>
              </div>
              <span className="font-black text-[#173F38] text-[16px]">—</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-[#F8F7F3] rounded-[12px] border border-[#E9E4DA]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#DCE9E6] flex items-center justify-center">
                  <Building2 className="w-[18px] h-[18px] text-[#173F38]" />
                </div>
                <span className="text-[13px] font-bold text-[#141716]">Partner Facilities</span>
              </div>
              <span className="font-black text-[#173F38] text-[16px]">—</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-[#FEE2E2]/30 rounded-[12px] border border-[#C93635]/20">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#FEE2E2] flex items-center justify-center">
                  <AlertTriangle className="w-[18px] h-[18px] text-[#C93635]" />
                </div>
                <span className="text-[13px] font-bold text-[#C93635]">Priority Zones</span>
              </div>
              <span className="font-black text-[#C93635] text-[16px]">{zones.length}</span>
            </div>
          </div>
        </Panel>

        <Panel padding="none" className="lg:col-span-2 overflow-hidden">
          <HybridMap query={`ambulance services ${provider?.name ?? "Mumbai India"}`} zoom={11} title={`${provider?.name ?? "Ambulance Provider"} operations hybrid map`} className="h-full min-h-[390px] rounded-none" overlay={<div className="pointer-events-none absolute bottom-4 left-4 rounded-[11px] border border-white/25 bg-[#0B3029]/90 px-4 py-3 text-white shadow-xl backdrop-blur-md"><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C7E8E1]">Operations coverage</p><p className="mt-1 text-[13px] font-semibold">{zones.length} active zones</p></div>} />
        </Panel>
      </div>

      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-[18px] font-bold text-[#141716]">Active Service Zones</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled>
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {zones.map((zone) => (
          <Panel key={zone.id} padding="none" className="overflow-hidden hover:shadow-md hover:border-[#173F38] transition-all group">
            <div className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#F8F7F3] rounded-[10px] flex items-center justify-center border border-[#E9E4DA] group-hover:bg-[#DCE9E6] group-hover:border-[#173F38] transition-colors">
                    <Navigation className="w-[20px] h-[20px] text-[#68645C] group-hover:text-[#173F38] transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#141716] text-[16px] group-hover:text-[#173F38] transition-colors">{zone.name}</h3>
                    <p className="text-[11px] text-[#68645C] font-bold uppercase tracking-wider">{zone.base}</p>
                  </div>
                </div>
                <StatusBadge status={zone.status === "active" ? "active" : "pending"} size="sm" />
              </div>

              <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#F0EFEA] mb-4">
                <div className="space-y-1">
                  <p className="text-[11px] text-[#68645C] font-bold uppercase tracking-wider">Coverage</p>
                  <div className="flex items-center gap-1.5 font-bold text-[#141716] text-[14px]">
                    <ShieldCheck className="w-[14px] h-[14px] text-[#065F46]" />
                    {zone.radius}
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] text-[#68645C] font-bold uppercase tracking-wider">Partners</p>
                  <div className="flex items-center gap-1.5 font-bold text-[#141716] text-[14px]">
                    <Building2 className="w-[14px] h-[14px] text-[#173F38]" />
                    {zone.hospitals}
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="primary" size="sm" className="flex-1" disabled>Manage Zone</Button>
                <Button variant="outline" size="sm" className="px-3" disabled>Edit</Button>
              </div>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}
