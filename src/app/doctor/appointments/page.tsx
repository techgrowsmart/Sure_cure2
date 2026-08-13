"use client";

import { useState } from "react";
import { demoData } from "@/data/demo";
import { Calendar, Clock, User, Video, MapPin, Filter, MoreHorizontal, MessageCircle } from "lucide-react";
import Button from "@/components/shared/Button";
import FilterChip from "@/components/shared/FilterChip";
import SearchBar from "@/components/shared/SearchBar";
import PageHeader from "@/components/shared/PageHeader";
import Tabs from "@/components/shared/Tabs";
import StatusBadge, { type Status } from "@/components/shared/StatusBadge";
import Avatar from "@/components/shared/Avatar";

export default function DoctorAppointmentsPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [activeFilter, setActiveFilter] = useState("all");

  const tabs = [
    { id: "all", label: "All" },
    { id: "today", label: "Today" },
    { id: "upcoming", label: "Upcoming" },
    { id: "completed", label: "Completed" },
  ];
  
  const filters = ["all", "in-person", "video-consultation", "home-visit"];

  const filteredAppointments = demoData.appointments.filter(apt => {
    const matchesFilter = activeFilter === "all" || apt.visitType === activeFilter;
    const matchesTab = activeTab === "all" || 
                      (activeTab === "today" && (apt.status === "confirmed" || apt.status === "upcoming")) ||
                      (activeTab === "upcoming" && apt.status === "upcoming") ||
                      (activeTab === "completed" && apt.status === "completed");
    return matchesFilter && matchesTab;
  });

  return (
    <div className="p-6">
      <PageHeader
        title="Appointments"
        description="Manage your patient consultations and schedule"
        actions={
          <Button variant="primary" size="sm">
            <Calendar className="w-[14px] h-[14px] mr-2" />
            Add Availability
          </Button>
        }
      />

      {/* Search */}
      <div className="mb-6">
        <SearchBar placeholder="Search by patient name, reason, or status..." />
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <Tabs
          variant="underline"
          tabs={tabs}
          defaultTab={activeTab}
        />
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
              {filter.replace("-", " ")}
            </FilterChip>
          ))}
        </div>
        <div className="text-[13px] text-[#68645C]">
          Showing <strong>{filteredAppointments.length}</strong> appointments
        </div>
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {filteredAppointments.map((appointment) => (
          <div
            key={appointment.id}
            className="bg-white rounded-[12px] border border-[#C8CAC5] overflow-hidden hover:shadow-md transition-all group"
          >
            <div className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  <Avatar src={appointment.patientImage} name={appointment.patientName} size="lg" />
                  <div>
                    <h3 className="font-bold text-[#141716] text-[16px] group-hover:text-[#173F38] transition-colors">{appointment.patientName}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <StatusBadge status={appointment.status as Status} size="sm" />
                      <span className="text-[12px] text-[#68645C] font-medium uppercase tracking-wider">• {appointment.visitType.replace("-", " ")}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[14px] font-bold text-[#141716]">{new Date(appointment.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>
                  <p className="text-[13px] text-[#173F38] font-bold">{appointment.time}</p>
                </div>
              </div>

              <div className="bg-[#F8F7F3] p-3 rounded-[10px] mb-5">
                <p className="text-[11px] font-bold text-[#68645C] uppercase tracking-wider mb-1">Reason for consultation</p>
                <p className="text-[13px] text-[#57544E] leading-relaxed">{appointment.notes || "General consultation regarding health concerns."}</p>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {(appointment.status === "confirmed" || appointment.status === "upcoming") && (
                    <Button variant="primary" size="sm" className="px-6">
                      {appointment.visitType === "video-consultation" ? (
                        <>
                          <Video className="w-[14px] h-[14px] mr-2" />
                          Join Call
                        </>
                      ) : (
                        "Start Session"
                      )}
                    </Button>
                  )}
                  <Button variant="outline" size="sm">
                    Patient File
                  </Button>
                  <Button variant="ghost" size="sm" className="w-9 h-9 p-0 flex items-center justify-center">
                    <MessageCircle className="w-[16px] h-[16px]" />
                  </Button>
                </div>
                
                <div className="flex gap-2">
                  {appointment.status !== "completed" && appointment.status !== "cancelled" && (
                    <>
                      <Button variant="outline" size="sm">
                        Reschedule
                      </Button>
                      <Button variant="ghost" size="sm" className="text-[#C93635] hover:bg-[#FEE2E2]">
                        Cancel
                      </Button>
                    </>
                  )}
                  <Button variant="ghost" size="sm" className="w-9 h-9 p-0 flex items-center justify-center">
                    <MoreHorizontal className="w-[18px] h-[18px]" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {filteredAppointments.length === 0 && (
          <div className="text-center py-20 bg-[#F8F7F3] rounded-[12px] border-2 border-dashed border-[#E9E4DA]">
            <Calendar className="w-12 h-12 text-[#C8CAC5] mx-auto mb-3" />
            <h3 className="text-[16px] font-semibold text-[#141716]">No appointments found</h3>
            <p className="text-[13px] text-[#68645C]">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </div>
    </div>
  );
}
