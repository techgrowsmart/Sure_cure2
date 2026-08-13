"use client";

import { useState } from "react";
import { demoData } from "@/data/demo";
import { User, Search, Calendar, Filter, MoreVertical, Phone, Mail, FileText } from "lucide-react";
import Button from "@/components/shared/Button";
import FilterChip from "@/components/shared/FilterChip";
import SearchBar from "@/components/shared/SearchBar";
import PageHeader from "@/components/shared/PageHeader";
import Avatar from "@/components/shared/Avatar";

export default function DoctorPatientsPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = ["all", "recent", "hypertension", "diabetes", "asthma"];

  const filteredPatients = activeFilter === "all"
    ? demoData.patients
    : demoData.patients.filter(p => 
        p.activeConditions.some(c => c.toLowerCase() === activeFilter.toLowerCase())
      );

  return (
    <div className="p-6">
      <PageHeader
        title="Patient Directory"
        description="Access and manage comprehensive patient health records"
        actions={
          <Button variant="primary" size="sm">
            <User className="w-[14px] h-[14px] mr-2" />
            Register Patient
          </Button>
        }
      />

      {/* Search */}
      <div className="mb-6">
        <SearchBar placeholder="Search by patient name, ID, or chronic condition..." />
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
          Total Patients: <strong>{demoData.patients.length}</strong>
        </div>
      </div>

      {/* Patients List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredPatients.map((patient) => (
          <div
            key={patient.id}
            className="bg-white rounded-[12px] border border-[#C8CAC5] overflow-hidden hover:shadow-md hover:border-[#173F38] transition-all group"
          >
            <div className="p-5">
              <div className="flex items-start gap-4 mb-4">
                <Avatar src={patient.image} name={patient.name} size="lg" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-[#141716] text-[16px] group-hover:text-[#173F38] transition-colors">{patient.name}</h3>
                      <p className="text-[12px] text-[#68645C] font-medium uppercase tracking-wider">{patient.age}y • {patient.gender} • {patient.bloodGroup || "O+"}</p>
                    </div>
                    <Button variant="ghost" size="sm" className="w-8 h-8 p-0 flex items-center justify-center">
                      <MoreVertical className="w-[16px] h-[16px]" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 py-3 border-y border-[#F0EFEA] mb-4">
                <div>
                  <p className="text-[11px] text-[#68645C] font-bold uppercase tracking-wider mb-1">Primary Concern</p>
                  <p className="text-[13px] text-[#141716] font-medium truncate">{patient.mainConcern}</p>
                </div>
                <div>
                  <p className="text-[11px] text-[#68645C] font-bold uppercase tracking-wider mb-1">Last Visit</p>
                  <p className="text-[13px] text-[#141716] font-medium">{new Date(patient.lastVisit).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-5 h-[26px] overflow-hidden">
                {patient.activeConditions.map((condition) => (
                  <span
                    key={condition}
                    className="text-[11px] font-medium text-[#C93635] bg-[#FEE2E2] px-2 py-0.5 rounded"
                  >
                    {condition}
                  </span>
                ))}
                {patient.activeConditions.length === 0 && (
                  <span className="text-[11px] font-medium text-[#065F46] bg-[#D1FAE5] px-2 py-0.5 rounded">No active conditions</span>
                )}
              </div>

              <div className="flex gap-2">
                <Button variant="primary" size="sm" className="flex-1">
                  <FileText className="w-[14px] h-[14px] mr-1.5" />
                  Health File
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Calendar className="w-[14px] h-[14px] mr-1.5" />
                  Schedule
                </Button>
                <Button variant="ghost" size="sm" className="w-9 h-9 p-0 flex items-center justify-center bg-[#F8F7F3]">
                  <Phone className="w-[14px] h-[14px]" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
