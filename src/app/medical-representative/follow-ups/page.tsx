"use client";

import { useState } from "react";
import { Check, Calendar, Bell } from "lucide-react";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import StatusBadge, { type Status } from "@/components/shared/StatusBadge";
import FilterChip from "@/components/shared/FilterChip";
import SearchBar from "@/components/shared/SearchBar";
import Avatar from "@/components/shared/Avatar";
import { completeFollowUp, useMedicalRepOperations } from "@/lib/medical-representative/state";

export default function MedicalRepFollowUpsPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [query, setQuery] = useState("");
  const { followUps } = useMedicalRepOperations();

  const filters = ["all", "due-today", "upcoming", "overdue", "completed"];

  const handleComplete = (followUpId: string) => {
    completeFollowUp(followUpId);
  };

  const statusFiltered = activeFilter === "all"
    ? followUps
    : followUps.filter(f => f.status === activeFilter);
  const filteredFollowUps = statusFiltered.filter(item => `${item.contact} ${item.organization} ${item.reason}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="p-6">
      <PageHeader
        title="Follow-up Tasks"
        description="Stay on top of your professional relationships and commitments"
      />

      <div className="mb-6">
        <SearchBar navigateOnSubmit={false} value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by contact name, organization, or reason..." />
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
              {filter.replace("-", " ").charAt(0).toUpperCase() + filter.replace("-", " ").slice(1)}
            </FilterChip>
          ))}
        </div>
        <div className="text-[13px] text-[#68645C]">
          Tasks Pending: <strong>{followUps.filter(f => f.status !== "completed").length}</strong>
        </div>
      </div>

      <div className="space-y-4">
        {filteredFollowUps.map((followUp) => (
          <div key={followUp.id} className="bg-white rounded-[12px] border border-[#C8CAC5] overflow-hidden hover:shadow-md transition-all group">
            <div className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <Avatar name={followUp.contact} size="md" />
                  <div>
                    <h3 className="font-bold text-[#141716] text-[16px] group-hover:text-[#173F38] transition-colors">{followUp.contact}</h3>
                    <p className="text-[13px] text-[#173F38] font-semibold">{followUp.organization}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={followUp.status === "due-today" ? "emergency" : followUp.status === "overdue" ? "emergency" : followUp.status === "upcoming" ? "pending" : "completed"} size="md" />
                </div>
              </div>

              <div className="bg-[#F8F7F3] p-4 rounded-[12px] border border-[#E9E4DA] mb-5">
                <p className="text-[11px] font-bold text-[#68645C] uppercase tracking-wider mb-1">Follow-up Reason</p>
                <p className="text-[13px] text-[#57544E] leading-relaxed italic">&ldquo;{followUp.reason}&rdquo;</p>
              </div>

              <div className="flex items-center justify-between border-t border-[#F0EFEA] pt-4 mt-4">
                <div className="flex items-center gap-6 text-[12px] text-[#68645C] font-medium">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-[14px] h-[14px] text-[#C93635]" />
                    <span className={followUp.status === "overdue" || followUp.status === "due-today" ? "text-[#C93635] font-bold" : ""}>
                      Due: {new Date(followUp.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </span>
                  </div>
                  {followUp.relatedProduct && (
                    <div className="flex items-center gap-1.5 text-[#173F38]">
                      <Bell className="w-[14px] h-[14px]" />
                      <span>{followUp.relatedProduct}</span>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2.5">
                  {followUp.status !== "completed" ? (
                    <Button variant="primary" size="sm" className="px-6" onClick={() => handleComplete(followUp.id)}>
                        <Check className="w-[14px] h-[14px] mr-1.5" />
                        Mark Completed
                      </Button>
                  ) : (
                    <span className="text-[12px] font-semibold text-[#315D54]">Completed</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {filteredFollowUps.length === 0 && (
          <div className="text-center py-20 bg-[#F8F7F3] rounded-[12px] border-2 border-dashed border-[#E9E4DA]">
            <Check className="w-12 h-12 text-[#C8CAC5] mx-auto mb-3" />
            <h3 className="text-[16px] font-semibold text-[#141716]">All caught up!</h3>
            <p className="text-[13px] text-[#68645C]">No pending follow-ups in this view.</p>
          </div>
        )}
      </div>
    </div>
  );
}
