"use client";

import { FileText, Upload } from "lucide-react";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";

export default function AmbulanceDocumentsPage() {
  return (
    <div className="p-6">
      <PageHeader
        title="Fleet Compliance"
        description="Manage vehicle registrations, insurance policies, and staff certifications"
        actions={
          <Button variant="primary" size="sm" disabled>
            <Upload className="w-[14px] h-[14px] mr-2" />
            Upload New Document
          </Button>
        }
      />

      <Panel padding="lg" className="border border-[#C8CAC5] text-center py-12">
        <div className="w-16 h-16 bg-[#F8F7F3] rounded-full flex items-center justify-center mx-auto mb-4">
          <FileText className="w-8 h-8 text-[#68645C]" />
        </div>
        <h3 className="text-[16px] font-bold text-[#141716] mb-2">No compliance documents yet</h3>
        <p className="text-[13px] text-[#68645C] max-w-md mx-auto mb-6">
          Document uploads will be connected to your provider verification record in a future release.
        </p>
        <Button variant="outline" size="sm" disabled>
          Upload First Document
        </Button>
      </Panel>
    </div>
  );
}
