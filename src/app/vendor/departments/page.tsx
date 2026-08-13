"use client";

import { useState } from "react";
import { demoData } from "@/data/demo";
import { Building2, Users, Clock, Plus, Edit, ToggleRight, MoreHorizontal, Activity, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import StatusBadge from "@/components/shared/StatusBadge";
import SearchBar from "@/components/shared/SearchBar";
import Avatar from "@/components/shared/Avatar";

export default function VendorDepartmentsPage() {
  const [departments, setDepartments] = useState(demoData.hospitals[0].specialties.map((name, i) => ({
    id: `dept-${i}`,
    name,
    head: demoData.doctors[i]?.name || "Senior Consultant",
    headImage: demoData.doctors[i]?.image,
    doctorCount: 8 + (i * 2),
    operatingHours: "24/7",
    status: "active" as const,
    load: 65 + (i * 5)
  })));

  return (
    <div className="p-6">
      <PageHeader
        title="Department Management"
        description="Monitor specialized units, staffing levels, and operational load"
        actions={
          <Button variant="primary" size="sm">
            <Plus className="w-[14px] h-[14px] mr-2" />
            Add New Department
          </Button>
        }
      />

      <div className="mb-6">
        <SearchBar placeholder="Search departments by name or unit head..." />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map((dept) => (
          <Panel key={dept.id} padding="none" className="hover:shadow-md hover:border-[#173F38] transition-all group overflow-hidden">
            <div className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-[#DCE9E6] rounded-[12px] flex items-center justify-center group-hover:bg-[#173F38] transition-colors duration-300">
                  <Building2 className="w-[24px] h-[24px] text-[#173F38] group-hover:text-white transition-colors duration-300" />
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={dept.status === "active" ? "active" : "inactive"} size="sm" />
                  <Button variant="ghost" size="sm" className="w-8 h-8 p-0 flex items-center justify-center">
                    <MoreHorizontal className="w-[16px] h-[16px]" />
                  </Button>
                </div>
              </div>
              
              <h3 className="font-bold text-[#141716] text-[17px] mb-1.5 group-hover:text-[#173F38] transition-colors">{dept.name}</h3>
              
              <div className="flex items-center gap-3 mb-6">
                <Avatar src={dept.headImage} name={dept.head} size="sm" />
                <div className="min-w-0">
                  <p className="text-[11px] text-[#68645C] font-bold uppercase tracking-wider">Unit Head</p>
                  <p className="text-[13px] text-[#141716] font-medium truncate">{dept.head}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 py-4 border-y border-[#F0EFEA]">
                <div className="space-y-1">
                  <p className="text-[11px] text-[#68645C] font-bold uppercase tracking-wider">Active Staff</p>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-[14px] h-[14px] text-[#173F38]" />
                    <span className="text-[14px] font-bold text-[#141716]">{dept.doctorCount}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] text-[#68645C] font-bold uppercase tracking-wider">Current Load</p>
                  <div className="flex items-center gap-1.5">
                    <Activity className="w-[14px] h-[14px] text-[#C93635]" />
                    <span className="text-[14px] font-bold text-[#141716]">{dept.load}%</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[12px] text-[#68645C] font-medium">
                  <Clock className="w-[14px] h-[14px]" />
                  <span>Available: {dept.operatingHours}</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Edit className="w-[14px] h-[14px]" />
                  </Button>
                  <Button variant="ghost" size="sm" className="w-8 h-8 p-0 flex items-center justify-center bg-[#F8F7F3] border border-[#E9E4DA]">
                    <ToggleRight className="w-[18px] h-[18px] text-[#065F46]" />
                  </Button>
                </div>
              </div>
            </div>
            {/* Load indicator bar */}
            <div className="h-1 w-full bg-[#E9E4DA]">
              <div 
                className={cn(
                  "h-full transition-all duration-500",
                  dept.load > 80 ? "bg-[#C93635]" : dept.load > 60 ? "bg-[#173F38]" : "bg-[#065F46]"
                )} 
                style={{ width: `${dept.load}%` }}
              ></div>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}
