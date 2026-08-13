"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Clock, Truck, AlertTriangle, ToggleRight, Save, ShieldCheck, Activity, Settings, Navigation } from "lucide-react";
import { usePrototypeSession } from "@/lib/use-prototype-session";
import { ambulanceProviders } from "@/data/demo/ambulance";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";

type DashboardData = {
  metrics: {
    totalFleet: number;
    availableVehicles: number;
    activeRequests: number;
    onDutyCrew: number;
    completedToday: number;
  };
};

export default function AmbulanceAvailabilityPage() {
  const session = usePrototypeSession();
  const provider = useMemo(
    () => ambulanceProviders.find((p) => p.name === session?.name) ?? ambulanceProviders[0],
    [session],
  );
  const [data, setData] = useState<DashboardData | null>(null);

  const load = useCallback(async () => {
    const response = await fetch(`/api/ambulance/dashboard?providerId=${encodeURIComponent(provider?.id ?? "")}`, { cache: "no-store" });
    if (!response.ok) return;
    setData((await response.json()) as DashboardData);
  }, [provider]);

  useEffect(() => {
    const timeout = setTimeout(load, 0);
    const interval = setInterval(load, 10000);
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [load]);

  const metrics = data?.metrics ?? { totalFleet: 0, availableVehicles: 0, activeRequests: 0, onDutyCrew: 0, completedToday: 0 };
  const onTrip = metrics.activeRequests;
  const service = Math.max(0, metrics.totalFleet - metrics.availableVehicles - onTrip);

  const fleetStats = {
    total: metrics.totalFleet,
    ready: metrics.availableVehicles,
    onTrip,
    service,
  };

  return (
    <div className="p-6">
      <PageHeader
        title="Service Availability"
        description="Configure operational hours, dispatch modes, and fleet readiness status"
        actions={
          <Button variant="primary" size="sm" disabled>
            <Save className="w-[14px] h-[14px] mr-2" />
            Save Configuration
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Service Toggle Panel */}
        <Panel padding="lg" className="border-l-4 border-l-[#C93635]">
          <div className="flex items-center gap-2 mb-6">
            <Activity className="w-[18px] h-[18px] text-[#C93635]" />
            <h2 className="text-[16px] font-bold text-[#141716]">Active Dispatch Modes</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-[#FEE2E2]/30 rounded-[12px] border border-[#C93635]/20 group hover:border-[#C93635]/50 transition-all">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#FEE2E2] flex items-center justify-center">
                  <AlertTriangle className="w-[18px] h-[18px] text-[#C93635]" />
                </div>
                <div>
                  <p className="text-[13px] font-bold text-[#141716]">Emergency SOS (911)</p>
                  <p className="text-[11px] text-[#C93635] font-medium">Critical life-saving transport</p>
                </div>
              </div>
              <ToggleRight className="w-[24px] h-[24px] text-[#C93635]" />
            </div>
            
            <div className="flex items-center justify-between p-4 bg-[#F8F7F3] rounded-[12px] border border-[#E9E4DA] group hover:border-[#173F38] transition-all">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#DCE9E6] flex items-center justify-center">
                  <Truck className="w-[18px] h-[18px] text-[#173F38]" />
                </div>
                <div>
                  <p className="text-[13px] font-bold text-[#141716]">Non-Emergency Transport</p>
                  <p className="text-[11px] text-[#68645C]">Scheduled inter-facility transfers</p>
                </div>
              </div>
              <ToggleRight className="w-[24px] h-[24px] text-[#173F38]" />
            </div>
          </div>
        </Panel>

        {/* Operating Hours Panel */}
        <Panel padding="lg">
          <div className="flex items-center gap-2 mb-6">
            <Clock className="w-[18px] h-[18px] text-[#173F38]" />
            <h2 className="text-[16px] font-bold text-[#141716]">Operational Hours</h2>
          </div>
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-[#F8F7F3] rounded-[12px] border border-[#E9E4DA]">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-[18px] h-[18px] text-[#065F46]" />
                <span className="text-[13px] font-bold text-[#141716]">Round-the-Clock (24/7)</span>
              </div>
              <input type="checkbox" defaultChecked disabled className="w-5 h-5 accent-[#173F38] rounded cursor-not-allowed opacity-50" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-[#68645C] uppercase tracking-wider mb-2">Primary Shift Start</label>
                <input
                  type="time"
                  defaultValue="00:00"
                  disabled
                  className="w-full h-[44px] px-4 border border-[#C8CAC5] rounded-[10px] bg-[#F8F7F3] font-medium opacity-60 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#68645C] uppercase tracking-wider mb-2">Primary Shift End</label>
                <input
                  type="time"
                  defaultValue="23:59"
                  disabled
                  className="w-full h-[44px] px-4 border border-[#C8CAC5] rounded-[10px] bg-[#F8F7F3] font-medium opacity-60 cursor-not-allowed"
                />
              </div>
            </div>
          </div>
        </Panel>
      </div>

      <Panel padding="lg" className="border-t-4 border-t-[#173F38]">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-[18px] font-bold text-[#141716]">Live Fleet Status</h2>
            <p className="text-[13px] text-[#68645C]">Current readiness of all registered ambulance units</p>
          </div>
          <Button variant="outline" size="sm" href="/ambulance/fleet">Manage All Units</Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="p-5 bg-[#F8F7F3] rounded-[16px] border border-[#E9E4DA] relative overflow-hidden group hover:border-[#173F38] transition-all">
            <div className="flex items-center justify-between relative z-10 mb-2">
              <p className="text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Total Fleet</p>
              <Truck className="w-[18px] h-[18px] text-[#173F38]/30 group-hover:text-[#173F38] transition-colors" />
            </div>
            <p className="text-[32px] font-black text-[#141716] relative z-10">{fleetStats.total}</p>
            <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform">
              <Truck className="w-24 h-24" />
            </div>
          </div>

          <div className="p-5 bg-[#D1FAE5]/40 rounded-[16px] border border-[#D1FAE5] relative overflow-hidden group hover:border-[#065F46] transition-all">
            <div className="flex items-center justify-between relative z-10 mb-2">
              <p className="text-[11px] font-bold text-[#065F46] uppercase tracking-wider">Units Ready</p>
              <ShieldCheck className="w-[18px] h-[18px] text-[#065F46]/30 group-hover:text-[#065F46] transition-colors" />
            </div>
            <p className="text-[32px] font-black text-[#065F46] relative z-10">{fleetStats.ready}</p>
            <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform text-[#065F46]">
              <ShieldCheck className="w-24 h-24" />
            </div>
          </div>

          <div className="p-5 bg-[#DBEAFE]/40 rounded-[16px] border border-[#DBEAFE] relative overflow-hidden group hover:border-[#1E40AF] transition-all">
            <div className="flex items-center justify-between relative z-10 mb-2">
              <p className="text-[11px] font-bold text-[#1E40AF] uppercase tracking-wider">Active Trips</p>
              <Navigation className="w-[18px] h-[18px] text-[#1E40AF]/30 group-hover:text-[#1E40AF] transition-colors" />
            </div>
            <p className="text-[32px] font-black text-[#1E40AF] relative z-10">{fleetStats.onTrip}</p>
            <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform text-[#1E40AF]">
              <Navigation className="w-24 h-24" />
            </div>
          </div>

          <div className="p-5 bg-[#FEE2E2]/40 rounded-[16px] border border-[#FEE2E2] relative overflow-hidden group hover:border-[#C93635] transition-all">
            <div className="flex items-center justify-between relative z-10 mb-2">
              <p className="text-[11px] font-bold text-[#C93635] uppercase tracking-wider">Off-Line</p>
              <Settings className="w-[18px] h-[18px] text-[#C93635]/30 group-hover:text-[#C93635] transition-colors" />
            </div>
            <p className="text-[32px] font-black text-[#C93635] relative z-10">{fleetStats.service}</p>
            <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform text-[#C93635]">
              <Settings className="w-24 h-24" />
            </div>
          </div>
        </div>
      </Panel>
    </div>
  );
}
