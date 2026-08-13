"use client";

import { useState } from "react";
import { demoData } from "@/data/demo";
import { MessageSquare, Check, X, Phone, Mail, Clock, Calendar, User } from "lucide-react";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import StatusBadge from "@/components/shared/StatusBadge";
import FilterChip from "@/components/shared/FilterChip";
import SearchBar from "@/components/shared/SearchBar";
import Avatar from "@/components/shared/Avatar";

export default function VendorEnquiriesPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [enquiries, setEnquiries] = useState([
    { id: "enq-1", name: "Aarav Mehta", service: "Cardiology Consultation", message: "I would like to book an appointment with Dr. Sarah Jenkins for next week. Do you have slots available on Wednesday?", date: "Today", time: "10:30 AM", status: "new", contactPreference: "email" },
    { id: "enq-2", name: "Priya Sharma", service: "MRI Scan (Brain)", message: "What is the current wait time for MRI results? I had my scan yesterday.", date: "Today", time: "09:15 AM", status: "new", contactPreference: "phone" },
    { id: "enq-3", name: "Vikram Singh", service: "General Medicine", message: "Need to reschedule my follow-up appointment from tomorrow to Friday.", date: "Yesterday", time: "04:30 PM", status: "in-progress", contactPreference: "email" },
    { id: "enq-4", name: "Neha Roy", service: "Diagnostic Tests", message: "Do you offer home sample collection in the Western Suburbs area?", date: "Yesterday", time: "11:20 AM", status: "responded", contactPreference: "phone" },
    { id: "enq-5", name: "Ishita Banerjee", service: "Neurology", message: "Looking for Dr. Rahul Sen's consultation fees and availability.", date: "2 days ago", time: "02:45 PM", status: "closed", contactPreference: "email" },
  ]);

  const filters = ["all", "new", "in-progress", "responded", "closed"];

  const handleRespond = (enquiryId: string) => {
    setEnquiries(prev => prev.map(e => e.id === enquiryId ? { ...e, status: "in-progress" as const } : e));
  };

  const handleClose = (enquiryId: string) => {
    setEnquiries(prev => prev.map(e => e.id === enquiryId ? { ...e, status: "closed" as const } : e));
  };

  const filteredEnquiries = activeFilter === "all"
    ? enquiries
    : enquiries.filter(e => e.status === activeFilter);

  return (
    <div className="p-6">
      <PageHeader
        title="Patient Enquiries"
        description="Review and respond to service requests and general questions"
        actions={
          <Button variant="outline" size="sm">
            <Calendar className="w-[14px] h-[14px] mr-2" />
            Operational Hours
          </Button>
        }
      />

      <div className="mb-6">
        <SearchBar placeholder="Search by patient name, service, or message content..." />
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
          Unread Enquiries: <strong>{enquiries.filter(e => e.status === "new").length}</strong>
        </div>
      </div>

      <div className="space-y-4">
        {filteredEnquiries.map((enquiry) => (
          <div key={enquiry.id} className="bg-white rounded-[12px] border border-[#C8CAC5] overflow-hidden hover:shadow-sm transition-all group">
            <div className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <Avatar name={enquiry.name} size="md" />
                  <div>
                    <h3 className="font-bold text-[#141716] text-[16px] group-hover:text-[#173F38] transition-colors">{enquiry.name}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[12px] text-[#173F38] font-semibold">{enquiry.service}</span>
                      <span className="text-[12px] text-[#68645C] font-medium uppercase tracking-wider">• Via {enquiry.contactPreference}</span>
                    </div>
                  </div>
                </div>
                <StatusBadge status={enquiry.status === "new" ? "pending" : enquiry.status === "in-progress" ? "active" : enquiry.status === "responded" ? "completed" : "inactive"} size="md" />
              </div>

              <div className="bg-[#F8F7F3] p-4 rounded-[12px] border border-[#E9E4DA] mb-4">
                <p className="text-[13px] text-[#57544E] leading-relaxed italic">&ldquo;{enquiry.message}&rdquo;</p>
              </div>

              <div className="flex items-center justify-between border-t border-[#F0EFEA] pt-4 mt-4">
                <div className="flex items-center gap-6 text-[12px] text-[#68645C] font-medium">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-[14px] h-[14px]" />
                    <span>{enquiry.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-[14px] h-[14px]" />
                    <span>{enquiry.time}</span>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  {enquiry.status === "new" && (
                    <>
                      <Button variant="primary" size="sm" className="px-5" onClick={() => handleRespond(enquiry.id)}>
                        <MessageSquare className="w-[14px] h-[14px] mr-2" />
                        Respond
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleClose(enquiry.id)}>
                        Archive
                      </Button>
                    </>
                  )}
                  {enquiry.status === "in-progress" && (
                    <Button variant="primary" size="sm" onClick={() => handleClose(enquiry.id)}>
                      <Check className="w-[14px] h-[14px] mr-2" />
                      Mark Resolved
                    </Button>
                  )}
                  {enquiry.status === "responded" && (
                    <Button variant="soft" size="sm">
                      Follow Up
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {filteredEnquiries.length === 0 && (
          <div className="text-center py-20 bg-[#F8F7F3] rounded-[12px] border-2 border-dashed border-[#E9E4DA]">
            <MessageSquare className="w-12 h-12 text-[#C8CAC5] mx-auto mb-3" />
            <h3 className="text-[16px] font-semibold text-[#141716]">No enquiries in this view</h3>
            <p className="text-[13px] text-[#68645C]">Try a different filter or search term.</p>
          </div>
        )}
      </div>
    </div>
  );
}
