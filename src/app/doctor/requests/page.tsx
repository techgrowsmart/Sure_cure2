"use client";

import { useState } from "react";
import { demoData } from "@/data/demo";
import { Calendar, Clock, User, Video, MapPin, Check, X, Calendar as CalendarIcon, MessageCircle } from "lucide-react";
import Button from "@/components/shared/Button";
import FilterChip from "@/components/shared/FilterChip";
import SearchBar from "@/components/shared/SearchBar";
import PageHeader from "@/components/shared/PageHeader";
import StatusBadge from "@/components/shared/StatusBadge";
import Avatar from "@/components/shared/Avatar";

export default function DoctorRequestsPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [requests, setRequests] = useState(demoData.appointments.filter(a => a.status === "requested"));

  const filters = ["all", "requested", "reschedule-requested"];

  const handleAcceptRequest = (requestId: string) => {
    setRequests(prev => prev.filter(r => r.id !== requestId));
  };

  const handleDeclineRequest = (requestId: string) => {
    setRequests(prev => prev.filter(r => r.id !== requestId));
  };

  const filteredRequests = requests.filter(r => {
    if (activeFilter === "all") return true;
    return r.status === activeFilter;
  });

  return (
    <div className="p-6">
      <PageHeader
        title="Patient Requests"
        description="Review incoming appointment requests and clinical consultation needs"
      />

      {/* Search */}
      <div className="mb-6">
        <SearchBar placeholder="Search by patient name, reason, or priority..." />
      </div>

      {/* Filters */}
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
          Unprocessed Requests: <strong>{requests.length}</strong>
        </div>
      </div>

      {/* Requests List */}
      <div className="space-y-4">
        {filteredRequests.map((request) => (
          <div
            key={request.id}
            className="bg-white rounded-[12px] border border-[#C8CAC5] overflow-hidden hover:shadow-md transition-all group"
          >
            <div className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <Avatar src={request.patientImage} name={request.patientName} size="lg" />
                  <div>
                    <h3 className="font-bold text-[#141716] text-[16px] group-hover:text-[#173F38] transition-colors">{request.patientName}</h3>
                    <p className="text-[12px] text-[#68645C] font-medium uppercase tracking-wider">REQUEST ID: #{request.id.toUpperCase().slice(-6)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <StatusBadge status="pending" size="md" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-[13px] text-[#57544E]">
                    <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#F8F7F3] border border-[#E9E4DA]">
                      <CalendarIcon className="w-[16px] h-[16px] text-[#173F38]" />
                    </div>
                    <div>
                      <p className="text-[11px] text-[#68645C] font-bold uppercase tracking-wider mb-0.5">Requested Date</p>
                      <p className="font-medium text-[#141716]">{new Date(request.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" })}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-[13px] text-[#57544E]">
                    <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#F8F7F3] border border-[#E9E4DA]">
                      <Clock className="w-[16px] h-[16px] text-[#173F38]" />
                    </div>
                    <div>
                      <p className="text-[11px] text-[#68645C] font-bold uppercase tracking-wider mb-0.5">Requested Time</p>
                      <p className="font-medium text-[#141716]">{request.time}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-[#F8F7F3] p-4 rounded-[12px] border border-[#E9E4DA]">
                  <p className="text-[11px] font-bold text-[#68645C] uppercase tracking-wider mb-1">Reason & Notes</p>
                  <p className="text-[13px] text-[#57544E] leading-relaxed italic">&ldquo;{request.notes || "No specific notes provided."}&rdquo;</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#F0EFEA]">
                <div className="flex gap-2">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#DCE9E6] text-[#173F38] rounded-full text-[12px] font-bold border border-[#173F38]/10">
                    {request.visitType === "video-consultation" ? <Video className="w-3.5 h-3.5" /> : <MapPin className="w-3.5 h-3.5" />}
                    <span className="uppercase">{request.visitType.replace("-", " ")}</span>
                  </div>
                </div>
                
                <div className="flex gap-2.5">
                  <Button
                    variant="primary"
                    size="sm"
                    className="px-8 bg-[#173F38]"
                    onClick={() => handleAcceptRequest(request.id)}
                  >
                    <Check className="w-[14px] h-[14px] mr-1.5" />
                    Accept Request
                  </Button>
                  <Button variant="outline" size="sm" className="px-6">
                    <CalendarIcon className="w-[14px] h-[14px] mr-1.5" />
                    Reschedule
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-[#C93635] hover:bg-[#FEE2E2]"
                    onClick={() => handleDeclineRequest(request.id)}
                  >
                    <X className="w-[14px] h-[14px] mr-1.5" />
                    Decline
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {filteredRequests.length === 0 && (
          <div className="text-center py-20 bg-[#F8F7F3] rounded-[12px] border-2 border-dashed border-[#E9E4DA]">
            <MessageCircle className="w-12 h-12 text-[#C8CAC5] mx-auto mb-3" />
            <h3 className="text-[16px] font-semibold text-[#141716]">No pending requests</h3>
            <p className="text-[13px] text-[#68645C]">You&apos;re all caught up with your patient queue.</p>
          </div>
        )}
      </div>
    </div>
  );
}
