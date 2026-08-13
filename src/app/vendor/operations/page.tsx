"use client";

import { demoData } from "@/data/demo";
import { cn } from "@/lib/utils";
import { Clock, MapPin, AlertCircle, ToggleRight, Save, ShieldCheck, Activity, Users } from "lucide-react";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";

export default function VendorOperationsPage() {
  const facility = demoData.hospitals[0];

  return (
    <div className="p-6">
      <PageHeader
        title="Operational Settings"
        description="Configure facility-wide availability, capacity limits, and emergency protocols"
        actions={
          <Button variant="primary" size="sm">
            <Save className="w-[14px] h-[14px] mr-2" />
            Save Configuration
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Availability & Hours */}
        <Panel padding="lg" className="border-l-4 border-l-[#173F38]">
          <div className="flex items-center gap-2 mb-6">
            <Clock className="w-[18px] h-[18px] text-[#173F38]" />
            <h2 className="text-[16px] font-bold text-[#141716]">Service Availability</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-[#F8F7F3] rounded-[12px] border border-[#E9E4DA] group hover:border-[#173F38] transition-all">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#DCE9E6] flex items-center justify-center">
                  <ShieldCheck className="w-[18px] h-[18px] text-[#173F38]" />
                </div>
                <div>
                  <p className="text-[13px] font-bold text-[#141716]">24/7 Global Operations</p>
                  <p className="text-[11px] text-[#68645C]">All departments remain active</p>
                </div>
              </div>
              <ToggleRight className="w-[24px] h-[24px] text-[#173F38] cursor-pointer" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-[#68645C] uppercase tracking-wider mb-2">Shift Start</label>
                <input
                  type="time"
                  defaultValue="00:00"
                  className="w-full h-[44px] px-4 border border-[#C8CAC5] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#173F38] bg-[#F8F7F3] font-medium"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#68645C] uppercase tracking-wider mb-2">Shift End</label>
                <input
                  type="time"
                  defaultValue="23:59"
                  className="w-full h-[44px] px-4 border border-[#C8CAC5] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#173F38] bg-[#F8F7F3] font-medium"
                />
              </div>
            </div>
          </div>
        </Panel>

        {/* Capacity Management */}
        <Panel padding="lg">
          <div className="flex items-center gap-2 mb-6">
            <Activity className="w-[18px] h-[18px] text-[#173F38]" />
            <h2 className="text-[16px] font-bold text-[#141716]">Capacity & Throughput</h2>
          </div>
          <div className="space-y-5">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-[12px] font-bold text-[#68645C] uppercase tracking-wider">Daily Patient Limit</label>
                <span className="text-[12px] font-bold text-[#173F38]">Current: 100</span>
              </div>
              <input
                type="range"
                min="50"
                max="500"
                defaultValue="100"
                className="w-full h-1.5 bg-[#E9E4DA] rounded-lg appearance-none cursor-pointer accent-[#173F38]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-bold text-[#68645C] uppercase tracking-wider mb-2">Consultation Slot Duration</label>
              <select defaultValue="30 Minutes" className="w-full h-[44px] px-4 border border-[#C8CAC5] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#173F38] bg-[#F8F7F3] font-medium">
                <option>15 Minutes</option>
                <option>30 Minutes</option>
                <option>45 Minutes</option>
                <option>60 Minutes</option>
              </select>
            </div>
          </div>
        </Panel>

        {/* Emergency Protocols */}
        <Panel padding="lg" className="border-l-4 border-l-[#C93635]">
          <div className="flex items-center gap-2 mb-6">
            <AlertCircle className="w-[18px] h-[18px] text-[#C93635]" />
            <h2 className="text-[16px] font-bold text-[#141716]">Emergency Protocols</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-[#FEE2E2]/30 rounded-[12px] border border-[#C93635]/20 group hover:border-[#C93635]/50 transition-all">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#FEE2E2] flex items-center justify-center">
                  <Activity className="w-[18px] h-[18px] text-[#C93635]" />
                </div>
                <div>
                  <p className="text-[13px] font-bold text-[#141716]">ER Response Mode</p>
                  <p className="text-[11px] text-[#C93635] font-medium">Prioritize critical admissions</p>
                </div>
              </div>
              <ToggleRight className="w-[24px] h-[24px] text-[#C93635] cursor-pointer" />
            </div>
            <div>
              <label className="block text-[12px] font-bold text-[#68645C] uppercase tracking-wider mb-2">Direct Dispatch Hotline</label>
              <input
                type="tel"
                defaultValue={facility.phone}
                className="w-full h-[44px] px-4 border border-[#C8CAC5] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#C93635] bg-[#F8F7F3] font-bold text-[#C93635]"
              />
            </div>
          </div>
        </Panel>

        {/* Specialized Services */}
        <Panel padding="lg">
          <div className="flex items-center gap-2 mb-6">
            <Users className="w-[18px] h-[18px] text-[#173F38]" />
            <h2 className="text-[16px] font-bold text-[#141716]">Specialized Service Toggles</h2>
          </div>
          <div className="space-y-3">
            {[
              { label: "Home Sample Collection", active: true, icon: MapPin },
              { label: "Video Consultation Hub", active: true, icon: Activity },
              { label: "Robotic Surgery Unit", active: false, icon: ShieldCheck },
              { label: "Elderly Care Program", active: true, icon: Users },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between p-3 bg-[#F8F7F3] rounded-[10px] border border-[#E9E4DA]">
                <div className="flex items-center gap-2.5">
                  <item.icon className={cn("w-4 h-4", item.active ? "text-[#173F38]" : "text-[#68645C]")} />
                  <span className={cn("text-[13px] font-medium", item.active ? "text-[#141716]" : "text-[#68645C]")}>{item.label}</span>
                </div>
                <ToggleRight className={cn("w-5 h-5 cursor-pointer", item.active ? "text-[#173F38]" : "text-[#C8CAC5]")} />
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
