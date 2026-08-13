"use client";

import { useState } from "react";
import { demoData } from "@/data/demo";
import { Users, BadgeCheck, Clock, Plus, Edit, Phone, Mail } from "lucide-react";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import StatusBadge from "@/components/shared/StatusBadge";
import SearchBar from "@/components/shared/SearchBar";
import FilterChip from "@/components/shared/FilterChip";
import Avatar from "@/components/shared/Avatar";

export default function VendorTeamPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = ["all", "doctor", "nurse", "technician", "administrator"];

  // Mix existing team with demo doctors for a richer list
  const staffMembers = [
    ...demoData.doctors.map(d => ({
      id: d.id,
      name: d.name,
      role: d.role,
      department: d.specialty,
      shift: "Morning (09 AM - 05 PM)",
      availability: "available" as const,
      image: d.image
    })),
    { id: "staff-1", name: "Sarah Jenkins, RN", role: "nurse", department: "Emergency", shift: "Night (09 PM - 07 AM)", availability: "on-duty", image: "/demo/avatars/nurses/sarah-jenkins-rn.jpg" },
    { id: "staff-2", name: "Michael Torres", role: "technician", department: "Radiology", shift: "Evening (02 PM - 10 PM)", availability: "available", image: "/demo/avatars/therapists/michael-torres.jpg" },
    { id: "staff-3", name: "Elena Rodriguez", role: "administrator", department: "Operations", shift: "Morning (09 AM - 05 PM)", availability: "available", image: "/demo/avatars/staff/elena-rodriguez.jpg" },
  ];

  const filteredTeam = activeFilter === "all" 
    ? staffMembers 
    : staffMembers.filter(t => t.role === activeFilter);

  return (
    <div className="p-6">
      <PageHeader
        title="Medical Team & Staff"
        description="Manage professional profiles, schedules, and availability"
        actions={
          <Button variant="primary" size="sm">
            <Plus className="w-[14px] h-[14px] mr-2" />
            Add Team Member
          </Button>
        }
      />

      <div className="mb-6">
        <SearchBar placeholder="Search by name, role, or department..." />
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
          Total Staff: <strong>{staffMembers.length}</strong>
        </div>
      </div>

      <Panel padding="none">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F8F7F3]">
              <tr>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Member</th>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Role & Department</th>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Shift Schedule</th>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Status</th>
                <th className="text-right px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTeam.map((member) => (
                <tr key={member.id} className="border-t border-[#E9E4DA] hover:bg-[#F8F7F3] transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar src={member.image} name={member.name} size="md" />
                      <div>
                        <span className="font-bold text-[#141716] text-[15px] group-hover:text-[#173F38] transition-colors">{member.name}</span>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[11px] text-[#68645C]">ID: STF-{member.id.slice(-4).toUpperCase()}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-[13px] font-medium text-[#141716] capitalize">{member.role}</div>
                    <div className="text-[12px] text-[#68645C]">{member.department}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-[13px] text-[#57544E]">
                      <Clock className="w-[14px] h-[14px] text-[#68645C]" />
                      <span>{member.shift}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={member.availability === "available" ? "active" : member.availability === "on-duty" ? "active" : "inactive"} size="sm" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm" className="w-8 h-8 p-0 flex items-center justify-center bg-white border border-[#E9E4DA]">
                        <Mail className="w-[14px] h-[14px] text-[#68645C]" />
                      </Button>
                      <Button variant="ghost" size="sm" className="w-8 h-8 p-0 flex items-center justify-center bg-white border border-[#E9E4DA]">
                        <Phone className="w-[14px] h-[14px] text-[#68645C]" />
                      </Button>
                      <Button variant="outline" size="sm">Edit</Button>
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
