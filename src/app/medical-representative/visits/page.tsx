"use client";

import { useState } from "react";
import { Calendar, Check, X, Navigation } from "lucide-react";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import StatusBadge, { type Status } from "@/components/shared/StatusBadge";
import FilterChip from "@/components/shared/FilterChip";
import SearchBar from "@/components/shared/SearchBar";
import Avatar from "@/components/shared/Avatar";
import { updateVisit, useMedicalRepOperations } from "@/lib/medical-representative/state";

export default function MedicalRepVisitsPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [query, setQuery] = useState("");
  const { visits } = useMedicalRepOperations();

  const filters = ["all", "today", "upcoming", "completed", "cancelled"];

  const handleComplete = (visitId: string) => {
    updateVisit(visitId, "completed");
  };

  const handleCancel = (visitId: string) => {
    updateVisit(visitId, "cancelled");
  };

  const statusFiltered = activeFilter === "all"
    ? visits
    : activeFilter === "today"
    ? visits.filter(v => v.date === "2024-01-15")
    : visits.filter(v => v.status === activeFilter);
  const filteredVisits = statusFiltered.filter(visit => `${visit.professional} ${visit.organization} ${visit.purpose}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="p-6">
      <PageHeader
        title="Field Visit Planner"
        description="Schedule and track your healthcare professional consultations"
      />

      <div className="mb-6">
        <SearchBar navigateOnSubmit={false} value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by professional name or organization..." />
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
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </FilterChip>
          ))}
        </div>
        <div className="text-[13px] text-[#68645C]">
          Visits Scheduled: <strong>{visits.filter(v => v.status !== "completed" && v.status !== "cancelled").length}</strong>
        </div>
      </div>

      <div className="space-y-4">
        {filteredVisits.map((visit) => (
          <div key={visit.id} className="bg-white rounded-[12px] border border-[#C8CAC5] overflow-hidden hover:shadow-md transition-all group">
            <div className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <Avatar name={visit.professional} size="lg" />
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="font-bold text-[#141716] text-[16px] group-hover:text-[#173F38] transition-colors">{visit.professional}</h3>
                      <StatusBadge status={visit.status === "scheduled" ? "pending" : visit.status === "confirmed" ? "active" : visit.status === "completed" ? "completed" : "inactive"} size="sm" />
                    </div>
                    <p className="text-[13px] text-[#173F38] font-semibold">{visit.organization}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[14px] font-bold text-[#141716]">{new Date(visit.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>
                  <p className="text-[13px] text-[#173F38] font-bold">{visit.time}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                <div className="bg-[#F8F7F3] p-3 rounded-[10px] border border-[#E9E4DA]">
                  <p className="text-[11px] font-bold text-[#68645C] uppercase tracking-wider mb-1">Visit Purpose</p>
                  <p className="text-[13px] text-[#57544E] leading-relaxed">{visit.purpose}</p>
                </div>
                <div className="bg-[#F8F7F3] p-3 rounded-[10px] border border-[#E9E4DA]">
                  <p className="text-[11px] font-bold text-[#68645C] uppercase tracking-wider mb-1">Portfolio Discussed</p>
                  <div className="flex flex-wrap gap-1.5">
                    {visit.productsDiscussed.map(p => (
                      <span key={p} className="text-[11px] bg-white text-[#173F38] px-2 py-0.5 rounded border border-[#173F38]/10 font-medium">{p}</span>
                    ))}
                  </div>
                </div>
              </div>

              {visit.notes && (
                <div className="mb-5 p-3 bg-white border border-[#E9E4DA] rounded-[10px] border-l-4 border-l-[#173F38]">
                  <p className="text-[12px] text-[#57544E] leading-relaxed italic">&ldquo;{visit.notes}&rdquo;</p>
                </div>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-[#F0EFEA]">
                <div className="flex gap-2.5">
                  {visit.status !== "completed" && visit.status !== "cancelled" && (
                    <>
                      <Button variant="primary" size="sm" className="px-6" onClick={() => handleComplete(visit.id)}>
                        <Check className="w-[14px] h-[14px] mr-1.5" />
                        Complete Visit
                      </Button>
                      <Button variant="outline" size="sm" className="px-6" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(visit.organization)}`}>
                        <Navigation className="w-[14px] h-[14px] mr-1.5" />
                        Directions
                      </Button>
                    </>
                  )}
                </div>
                
                <div className="flex gap-2">
                  {visit.status !== "completed" && visit.status !== "cancelled" && (
                    <Button variant="ghost" size="sm" className="text-[#C93635] hover:bg-[#FEE2E2]" onClick={() => handleCancel(visit.id)}>
                      <X className="w-[14px] h-[14px] mr-1.5" />
                      Cancel
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
