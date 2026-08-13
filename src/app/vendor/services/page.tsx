"use client";

import { useState } from "react";
import { demoData } from "@/data/demo";
import { Calendar, DollarSign, Clock, Plus, Edit, ToggleRight, Stethoscope, Activity, TestTube, Pill } from "lucide-react";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import StatusBadge from "@/components/shared/StatusBadge";
import SearchBar from "@/components/shared/SearchBar";
import FilterChip from "@/components/shared/FilterChip";

export default function VendorServicesPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = ["all", "Consultation", "Diagnostics", "Radiology", "Laboratory"];

  const services = [
    { id: "ser-1", name: "Cardiology Consultation", category: "Consultation", price: 1200, turnaroundTime: "30-45 mins", availability: "available", icon: Stethoscope },
    { id: "ser-2", name: "General Medicine", category: "Consultation", price: 500, turnaroundTime: "15-20 mins", availability: "available", icon: Stethoscope },
    { id: "ser-3", name: "MRI Scan (Brain)", category: "Radiology", price: 8500, turnaroundTime: "4-6 hours", availability: "available", icon: Activity },
    { id: "ser-4", name: "CT Scan (Chest)", category: "Radiology", price: 4500, turnaroundTime: "2-4 hours", availability: "available", icon: Activity },
    { id: "ser-5", name: "Complete Blood Count", category: "Laboratory", price: 450, turnaroundTime: "12 hours", availability: "available", icon: TestTube },
    { id: "ser-6", name: "Thyroid Profile", category: "Laboratory", price: 800, turnaroundTime: "24 hours", availability: "available", icon: TestTube },
    { id: "ser-7", name: "Home Sample Collection", category: "Diagnostics", price: 200, turnaroundTime: "Flexible", availability: "available", icon: Activity },
    { id: "ser-8", name: "Emergency Pharmacy", category: "Pharmacy", price: 0, turnaroundTime: "24/7", availability: "available", icon: Pill },
  ];

  const filteredServices = activeFilter === "all"
    ? services
    : services.filter(s => s.category.toLowerCase() === activeFilter.toLowerCase());

  return (
    <div className="p-6">
      <PageHeader
        title="Services Catalogue"
        description="Manage your facility's medical services, pricing, and availability"
        actions={
          <Button variant="primary" size="sm">
            <Plus className="w-[14px] h-[14px] mr-2" />
            Add New Service
          </Button>
        }
      />

      <div className="mb-6">
        <SearchBar placeholder="Search services by name or category..." />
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
              {filter}
            </FilterChip>
          ))}
        </div>
        <div className="text-[13px] text-[#68645C]">
          Total Services: <strong>{services.length}</strong>
        </div>
      </div>

      <Panel padding="none">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F8F7F3]">
              <tr>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Service Name</th>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Category</th>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Price (INR)</th>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Turnaround</th>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Status</th>
                <th className="text-right px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredServices.map((service) => {
                const Icon = service.icon;
                return (
                  <tr key={service.id} className="border-t border-[#E9E4DA] hover:bg-[#F8F7F3] transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#DCE9E6] rounded-[10px] flex items-center justify-center group-hover:bg-[#173F38] transition-colors">
                          <Icon className="w-[20px] h-[20px] text-[#173F38] group-hover:text-white transition-colors" />
                        </div>
                        <span className="font-bold text-[#141716] text-[15px] group-hover:text-[#173F38] transition-colors">{service.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[13px] font-medium text-[#57544E]">{service.category}</td>
                    <td className="px-6 py-4 text-[13px] font-bold text-[#141716]">₹{service.price > 0 ? service.price.toLocaleString() : "Free"}</td>
                    <td className="px-6 py-4 text-[13px] text-[#57544E]">{service.turnaroundTime}</td>
                    <td className="px-6 py-4">
                      <StatusBadge status={service.availability === "available" ? "active" : "inactive"} size="sm" />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm">
                          <Edit className="w-[14px] h-[14px] mr-1.5" />
                          Edit
                        </Button>
                        <Button variant="ghost" size="sm" className="w-8 h-8 p-0 flex items-center justify-center bg-white border border-[#E9E4DA]">
                          <ToggleRight className="w-[18px] h-[18px] text-[#065F46]" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
