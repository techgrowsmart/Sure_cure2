"use client";

import { demoData } from "@/data/demo";
import { Calendar, Users, Package, Clock, Check, MapPin, Activity, Star, Briefcase } from "lucide-react";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import StatusBadge from "@/components/shared/StatusBadge";
import Avatar from "@/components/shared/Avatar";
import { completeFollowUp, updateVisit, useMedicalRepOperations } from "@/lib/medical-representative/state";

export default function MedicalRepresentativeDashboard() {
  const { visits, followUps } = useMedicalRepOperations();

  const todayVisits = visits.filter(v => v.status !== "completed" && v.status !== "cancelled");
  const pendingFollowUps = followUps.filter(f => f.status !== "completed");
  const healthcareContacts = demoData.medicalRep.contacts.length;
  const productDiscussions = demoData.medicalRep.products.reduce((sum, p) => sum + p.discussionCount, 0);

  const handleCompleteVisit = (visitId: string) => {
    updateVisit(visitId, "completed");
  };

  const handleCompleteFollowUp = (followUpId: string) => {
    completeFollowUp(followUpId);
  };

  return (
    <div className="p-6">
      <PageHeader
        title="Welcome back, Alex Morgan"
        description="Here's your territory performance and daily itinerary"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Panel padding="md">
          <div className="flex items-center justify-between mb-2">
            <div className="w-8 h-8 rounded-lg bg-[#DCE9E6] flex items-center justify-center">
              <Calendar className="w-[18px] h-[18px] text-[#173F38]" />
            </div>
            <span className="text-[11px] text-[#065F46] font-bold bg-[#D1FAE5] px-1.5 py-0.5 rounded">{todayVisits.length} scheduled</span>
          </div>
          <h3 className="text-[28px] font-bold text-[#141716]">{todayVisits.length}</h3>
          <p className="text-[13px] text-[#68645C] font-medium">Open Visits</p>
        </Panel>
        <Panel padding="md">
          <div className="flex items-center justify-between mb-2">
            <div className="w-8 h-8 rounded-lg bg-[#FEF3C7] flex items-center justify-center">
              <Clock className="w-[18px] h-[18px] text-[#92400E]" />
            </div>
            <span className="text-[11px] text-[#92400E] font-bold bg-[#FEF3C7] px-1.5 py-0.5 rounded">{pendingFollowUps.length} pending</span>
          </div>
          <h3 className="text-[28px] font-bold text-[#141716]">{pendingFollowUps.length}</h3>
          <p className="text-[13px] text-[#68645C] font-medium">Pending Follow-ups</p>
        </Panel>
        <Panel padding="md">
          <div className="flex items-center justify-between mb-2">
            <div className="w-8 h-8 rounded-lg bg-[#DCE9E6] flex items-center justify-center">
              <Users className="w-[18px] h-[18px] text-[#173F38]" />
            </div>
            <span className="text-[11px] text-[#173F38] font-bold bg-[#F8F7F3] px-1.5 py-0.5 rounded border border-[#E9E4DA]">Territory A</span>
          </div>
          <h3 className="text-[28px] font-bold text-[#141716]">{healthcareContacts}</h3>
          <p className="text-[13px] text-[#68645C] font-medium">Healthcare Contacts</p>
        </Panel>
        <Panel padding="md">
          <div className="flex items-center justify-between mb-2">
            <div className="w-8 h-8 rounded-lg bg-[#DCE9E6] flex items-center justify-center">
              <Package className="w-[18px] h-[18px] text-[#173F38]" />
            </div>
            <span className="text-[11px] text-[#173F38] font-bold bg-[#DCE9E6] px-1.5 py-0.5 rounded">5 Active SKUs</span>
          </div>
          <h3 className="text-[28px] font-bold text-[#141716]">{productDiscussions}</h3>
          <p className="text-[13px] text-[#68645C] font-medium">Samples Distributed</p>
        </Panel>
      </div>

      <Panel padding="lg" className="mb-8 border-l-4 border-l-[#173F38]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-[18px] font-semibold text-[#141716]">Open Field Visits</h2>
            <p className="text-[13px] text-[#68645C]">Current scheduled and confirmed visits</p>
          </div>
          <Button variant="outline" size="sm" href="/medical-representative/visits">View Visits</Button>
        </div>
        <div className="space-y-4">
          {todayVisits.map((visit) => (
            <div key={visit.id} className="p-4 bg-[#F8F7F3] rounded-[12px] border border-[#E9E4DA] hover:border-[#173F38] transition-all group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <Avatar name={visit.professional} size="md" />
                  <div>
                    <h3 className="font-bold text-[#141716] text-[15px] group-hover:text-[#173F38] transition-colors">{visit.professional}</h3>
                    <p className="text-[12px] text-[#68645C] font-semibold uppercase tracking-wider">{visit.organization}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[14px] font-bold text-[#141716]">{visit.time}</p>
                  <StatusBadge status={visit.status === "scheduled" ? "pending" : visit.status === "confirmed" ? "active" : "completed"} size="sm" />
                </div>
              </div>
              <div className="flex items-center justify-between bg-white/60 p-3 rounded-lg border border-[#E9E4DA]">
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-bold text-[#68645C] uppercase tracking-wider mb-0.5">Primary Purpose</p>
                  <p className="text-[13px] text-[#57544E] truncate">{visit.purpose}</p>
                </div>
                <div className="flex gap-1">
                  {visit.productsDiscussed.map(p => (
                    <span key={p} className="text-[10px] bg-[#DCE9E6] text-[#173F38] px-2 py-0.5 rounded font-bold">{p}</span>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button variant="primary" size="sm" className="px-6" onClick={() => handleCompleteVisit(visit.id)}>
                  <Check className="w-[14px] h-[14px] mr-1.5" />
                  Check-in
                </Button>
                <Button variant="outline" size="sm" className="px-6" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(visit.organization)}`}>
                  <MapPin className="w-[14px] h-[14px] mr-1.5" />
                  Get Directions
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Pending Follow-ups */}
        <Panel padding="lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[18px] font-semibold text-[#141716]">Pending Tasks</h2>
            <Button variant="outline" size="sm" href="/medical-representative/follow-ups">View Follow-ups</Button>
          </div>
          <div className="space-y-4">
            {pendingFollowUps.slice(0, 3).map((followUp) => (
              <div key={followUp.id} className="p-4 bg-[#F8F7F3] rounded-[12px] border border-[#E9E4DA] group">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-[#141716] text-[15px] group-hover:text-[#173F38] transition-colors">{followUp.contact}</h3>
                    <p className="text-[12px] text-[#68645C] font-medium">{followUp.organization}</p>
                  </div>
                  <StatusBadge status={followUp.status === "due-today" ? "emergency" : followUp.status === "overdue" ? "emergency" : "pending"} size="sm" />
                </div>
                <p className="text-[13px] text-[#57544E] mb-4 line-clamp-1 italic">&ldquo;{followUp.reason}&rdquo;</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[11px] text-[#68645C] font-bold">
                    <Calendar className="w-[12px] h-[12px]" />
                    <span>Due: {followUp.dueDate}</span>
                  </div>
                  <Button variant="soft" size="sm" className="h-8" onClick={() => handleCompleteFollowUp(followUp.id)}>
                    Mark Done
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        {/* Territory Stats */}
        <Panel padding="lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[18px] font-semibold text-[#141716]">Portfolio Performance</h2>
            <Button variant="outline" size="sm" href="/medical-representative/products">View Products</Button>
          </div>
          <div className="space-y-4">
            {demoData.medicalRep.products.slice(0, 4).map((product) => (
              <div key={product.id} className="flex items-center justify-between p-3 bg-[#F8F7F3] rounded-[12px] border border-[#E9E4DA]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#DCE9E6] rounded-lg flex items-center justify-center">
                    <Package className="w-[18px] h-[18px] text-[#173F38]" />
                  </div>
                  <div>
                    <p className="font-bold text-[#141716] text-[14px]">{product.name}</p>
                    <p className="text-[11px] text-[#68645C] font-medium">{product.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[16px] font-bold text-[#173F38]">{product.discussionCount}</p>
                  <p className="text-[9px] text-[#68645C] font-bold uppercase tracking-widest">Leads</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* Area Quick Links */}
      <Panel padding="lg">
        <h2 className="text-[18px] font-semibold text-[#141716] mb-6">Field Operations</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Button variant="outline" href="/medical-representative/visits" className="flex flex-col items-center gap-2 py-6 text-center group border-dashed hover:bg-[#DCE9E6]">
            <Calendar className="w-[24px] h-[24px] text-[#68645C] group-hover:text-[#173F38]" />
            <span className="text-[13px] font-bold text-[#141716]">Planner</span>
          </Button>
          <Button variant="outline" href="/medical-representative/contacts" className="flex flex-col items-center gap-2 py-6 text-center group border-dashed hover:bg-[#DCE9E6]">
            <Users className="w-[24px] h-[24px] text-[#68645C] group-hover:text-[#173F38]" />
            <span className="text-[13px] font-bold text-[#141716]">Network</span>
          </Button>
          <Button variant="outline" href="/medical-representative/products" className="flex flex-col items-center gap-2 py-6 text-center group border-dashed hover:bg-[#DCE9E6]">
            <Briefcase className="w-[24px] h-[24px] text-[#68645C] group-hover:text-[#173F38]" />
            <span className="text-[13px] font-bold text-[#141716]">Portfolio</span>
          </Button>
          <Button variant="outline" href="/medical-representative/activity" className="flex flex-col items-center gap-2 py-6 text-center group border-dashed hover:bg-[#DCE9E6]">
            <Activity className="w-[24px] h-[24px] text-[#68645C] group-hover:text-[#173F38]" />
            <span className="text-[13px] font-bold text-[#141716]">Activity</span>
          </Button>
          <Button variant="outline" href="/medical-representative/settings" className="flex flex-col items-center gap-2 py-6 text-center group border-dashed hover:bg-[#DCE9E6]">
            <Star className="w-[24px] h-[24px] text-[#68645C] group-hover:text-[#173F38]" />
            <span className="text-[13px] font-bold text-[#141716]">Preferences</span>
          </Button>
        </div>
      </Panel>
    </div>
  );
}
