"use client";

import { FileText, Shield, AlertTriangle, X, Upload, Download, Eye, MoreHorizontal, Calendar } from "lucide-react";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import StatusBadge from "@/components/shared/StatusBadge";

export default function VendorDocumentsPage() {
  const documents = [
    { id: 1, name: "State Medical Council Registration", type: "Legal", status: "verified", expiry: "2025-12-31", size: "2.4 MB" },
    { id: 2, name: "NABH Accreditation Certificate", type: "Quality", status: "verified", expiry: "2026-03-15", size: "1.8 MB" },
    { id: 3, name: "Pharmacy Drug License (Form 20/21)", type: "License", status: "expiring-soon", expiry: "2024-02-28", size: "950 KB" },
    { id: 4, name: "Fire Safety Compliance NOC", type: "Safety", status: "verified", expiry: "2024-08-10", size: "1.2 MB" },
    { id: 5, name: "Biomedical Waste Management Authorization", type: "Compliance", status: "pending", expiry: "-", size: "Pending" },
    { id: 6, name: "Pollution Control Board Consent", type: "Environmental", status: "verified", expiry: "2025-05-20", size: "3.1 MB" },
    { id: 7, name: "Nodal Officer ID Documents", type: "Admin", status: "verified", expiry: "-", size: "1.1 MB" },
  ];

  return (
    <div className="p-6">
      <PageHeader
        title="Compliance & Documentation"
        description="Centralized repository for facility licenses, certifications, and legal documentation"
        actions={
          <Button variant="primary" size="sm">
            <Upload className="w-[14px] h-[14px] mr-2" />
            Upload New Document
          </Button>
        }
      />

      <Panel padding="none" className="overflow-hidden border border-[#C8CAC5]">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F8F7F3]">
              <tr>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Document Name</th>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Category</th>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Expiry Date</th>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Size</th>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Status</th>
                <th className="text-right px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc) => (
                <tr key={doc.id} className="border-t border-[#E9E4DA] hover:bg-[#F8F7F3] transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#DCE9E6] rounded-[10px] flex items-center justify-center border border-[#173F38]/10 group-hover:bg-[#173F38] transition-colors duration-300">
                        <FileText className="w-[18px] h-[18px] text-[#173F38] group-hover:text-white transition-colors duration-300" />
                      </div>
                      <div>
                        <span className="font-bold text-[#141716] text-[14px] group-hover:text-[#173F38] transition-colors">{doc.name}</span>
                        <p className="text-[11px] text-[#68645C] font-medium">REF: DOC-{doc.id}00{doc.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[13px] font-medium text-[#57544E]">{doc.type}</td>
                  <td className="px-6 py-4 text-[13px] font-medium text-[#57544E]">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#68645C]" />
                      <span className={doc.status === "expiring-soon" ? "text-[#C93635] font-bold" : ""}>{doc.expiry}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[12px] text-[#68645C] font-medium">{doc.size}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={doc.status === "verified" ? "active" : doc.status === "expiring-soon" ? "pending" : "inactive"} size="sm" />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm" className="w-8 h-8 p-0 flex items-center justify-center bg-white border border-[#E9E4DA]">
                        <Eye className="w-[14px] h-[14px] text-[#68645C]" />
                      </Button>
                      <Button variant="ghost" size="sm" className="w-8 h-8 p-0 flex items-center justify-center bg-white border border-[#E9E4DA]">
                        <Download className="w-[14px] h-[14px] text-[#68645C]" />
                      </Button>
                      <Button variant="outline" size="sm" className="h-8">Replace</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <div className="mt-8 flex items-center gap-4 p-4 bg-[#FEF3C7] rounded-[12px] border border-[#F59E0B]/20">
        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0">
          <AlertTriangle className="w-5 h-5 text-[#92400E]" />
        </div>
        <div className="flex-1">
          <h4 className="text-[14px] font-bold text-[#92400E]">Pending Document Action</h4>
          <p className="text-[13px] text-[#92400E]/80">Your <strong>Drug License</strong> is expiring in 20 days. Please upload the renewed certificate to avoid service interruption.</p>
        </div>
        <Button variant="primary" size="sm" className="bg-[#92400E] border-none">Renew Now</Button>
      </div>
    </div>
  );
}
