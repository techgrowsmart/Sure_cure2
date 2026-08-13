"use client";

import { useState } from "react";
import { demoData } from "@/data/demo";
import { FileText, User, Check, Filter, Eye, Download, Share2, Info, Clock } from "lucide-react";
import Button from "@/components/shared/Button";
import FilterChip from "@/components/shared/FilterChip";
import SearchBar from "@/components/shared/SearchBar";
import PageHeader from "@/components/shared/PageHeader";
import StatusBadge, { type Status } from "@/components/shared/StatusBadge";
import Avatar from "@/components/shared/Avatar";

export default function DoctorReportsPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [reports, setReports] = useState(demoData.reports);

  const filters = ["all", "pending", "ready", "blood-test", "radiology", "cardiology"];

  const handleMarkReviewed = (reportId: string) => {
    setReports(prev => prev.map(r => r.id === reportId ? { ...r, status: "ready" as const } : r));
  };

  const filteredReports = reports.filter(r => {
    if (activeFilter === "all") return true;
    if (activeFilter === "pending" || activeFilter === "ready") {
      return r.status === activeFilter;
    }
    return r.category === activeFilter;
  });

  return (
    <div className="p-6">
      <PageHeader
        title="Diagnostic Reports"
        description="Review and validate patient medical test results"
      />

      {/* Search */}
      <div className="mb-6">
        <SearchBar placeholder="Search by report title, patient name, or category..." />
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
          Showing <strong>{filteredReports.length}</strong> records
        </div>
      </div>

      {/* Reports List */}
      <div className="space-y-4">
        {filteredReports.map((report) => (
          <div
            key={report.id}
            className="bg-white rounded-[12px] border border-[#C8CAC5] overflow-hidden hover:shadow-md transition-all group"
          >
            <div className="p-5">
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="w-12 h-12 bg-[#F8F7F3] rounded-[10px] flex items-center justify-center flex-shrink-0 border border-[#E9E4DA] group-hover:bg-[#DCE9E6] group-hover:border-[#173F38] transition-colors">
                  <FileText className="w-[22px] h-[22px] text-[#68645C] group-hover:text-[#173F38] transition-colors" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-1">
                    <div className="min-w-0">
                      <h3 className="font-bold text-[#141716] text-[16px] truncate group-hover:text-[#173F38] transition-colors">{report.title}</h3>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[13px] text-[#173F38] font-bold">{report.patientName}</span>
                        <span className="text-[12px] text-[#68645C] font-medium uppercase tracking-wider">• {report.category.replace("-", " ")}</span>
                      </div>
                    </div>
                    <StatusBadge
                      status={report.status === "ready" ? "active" : "pending"}
                      size="md"
                    />
                  </div>

                  <div className="flex items-center gap-4 text-[12px] text-[#68645C] mt-2 mb-4">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-[14px] h-[14px]" />
                      <span>{new Date(report.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                    </div>
                    <span className="w-1 h-1 bg-[#C8CAC5] rounded-full"></span>
                    <span className="text-[#68645C]">Uploaded by {report.facilityName}</span>
                  </div>

                  {report.summary && (
                    <div className="mb-5 p-3 bg-[#F8F7F3] rounded-[10px] border border-[#E9E4DA]">
                      <div className="flex items-center gap-1.5 mb-1 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">
                        <Info className="w-[12px] h-[12px]" />
                        Initial Observations
                      </div>
                      <p className="text-[13px] text-[#57544E] leading-relaxed">{report.summary}</p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex flex-wrap gap-2.5">
                    <Button variant="primary" size="sm" className="px-5">
                      <Eye className="w-[14px] h-[14px] mr-2" />
                      Open Full Report
                    </Button>
                    {report.status === "pending" && (
                      <Button
                        variant="soft"
                        size="sm"
                        onClick={() => handleMarkReviewed(report.id)}
                      >
                        <Check className="w-[14px] h-[14px] mr-2" />
                        Mark as Reviewed
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      <Download className="w-[14px] h-[14px] mr-2" />
                      Download
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Share2 className="w-[14px] h-[14px] mr-2" />
                      Share with Team
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {filteredReports.length === 0 && (
          <div className="text-center py-20 bg-[#F8F7F3] rounded-[12px] border-2 border-dashed border-[#E9E4DA]">
            <FileText className="w-12 h-12 text-[#C8CAC5] mx-auto mb-3" />
            <h3 className="text-[16px] font-semibold text-[#141716]">No reports found</h3>
            <p className="text-[13px] text-[#68645C]">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
