"use client";

import { useState, useMemo, useCallback, useRef } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import {
  FileText,
  Download,
  Eye,
  Calendar,
  Share2,
  Search,
  Upload,
  Microscope,
  Pill,
  Heart,
  Activity,
  Stethoscope,
  FileSpreadsheet,
  FlaskConical,
  X,
  Check,
  Loader2,
  Filter,
} from "lucide-react";
import Button from "@/components/shared/Button";
import FilterChip from "@/components/shared/FilterChip";
import SearchBar from "@/components/shared/SearchBar";
import StatusBadge from "@/components/shared/StatusBadge";
import Dialog from "@/components/shared/Dialog";
import Panel from "@/components/shared/Panel";
import { usePatientRecords } from "@/lib/patient/use-patient-records";
import { addPatientRecord } from "@/services/patient/records";
import type { PatientMedicalRecord, MedicalRecordType } from "@/types/patient";
import { cn } from "@/lib/utils";

const FILTERS: MedicalRecordType[] = [
  "blood-test",
  "radiology",
  "prescription",
  "cardiology",
  "pathology",
  "diagnostics",
];

const FILTER_LABELS: Record<string, string> = {
  all: "All",
  "blood-test": "Blood Test",
  radiology: "Radiology",
  prescription: "Prescription",
  cardiology: "Cardiology",
  pathology: "Pathology",
  diagnostics: "Diagnostics",
};

const RECORD_META: Record<
  MedicalRecordType,
  { icon: React.ElementType; color: string; bg: string; label: string }
> = {
  "blood-test": { icon: FlaskConical, color: "text-[#92400E]", bg: "bg-[#FEF3C7]", label: "Blood Test" },
  radiology: { icon: FileSpreadsheet, color: "text-[#1E40AF]", bg: "bg-[#DBEAFE]", label: "Radiology" },
  prescription: { icon: Pill, color: "text-[#065F46]", bg: "bg-[#D1FAE5]", label: "Prescription" },
  cardiology: { icon: Heart, color: "text-[#C93635]", bg: "bg-[#FEE2E2]", label: "Cardiology" },
  pathology: { icon: Microscope, color: "text-[#6B21A8]", bg: "bg-[#F3E8FF]", label: "Pathology" },
  diagnostics: { icon: Activity, color: "text-[#173F38]", bg: "bg-[#DCE9E6]", label: "Diagnostics" },
  "discharge-summary": { icon: FileText, color: "text-[#57544E]", bg: "bg-[#E9E4DA]", label: "Discharge" },
  immunization: { icon: Stethoscope, color: "text-[#065F46]", bg: "bg-[#D1FAE5]", label: "Immunization" },
  "consultation-note": { icon: Stethoscope, color: "text-[#173F38]", bg: "bg-[#DCE9E6]", label: "Consultation" },
};

function RecordIcon({ type, className }: { type: MedicalRecordType; className?: string }) {
  const meta = RECORD_META[type];
  const Icon = meta?.icon ?? FileText;
  return (
    <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px]", meta?.bg ?? "bg-[#E9E4DA]")}>
      <Icon className={cn("h-5 w-5", meta?.color ?? "text-[#57544E]", className)} />
    </div>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function RecordDetail({
  record,
  onClose,
}: {
  record: PatientMedicalRecord;
  onClose: () => void;
}) {
  const { view, download, share } = usePatientRecords();
  const [sharing, setSharing] = useState(false);
  const [shareMsg, setShareMsg] = useState<string | null>(null);

  const handleView = async () => {
    const url = await view(record);
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleDownload = async () => {
    await download(record);
  };

  const handleShare = async () => {
    setSharing(true);
    const result = await share(record);
    setShareMsg(result.message);
    setSharing(false);
    setTimeout(() => setShareMsg(null), 3000);
  };

  const meta = RECORD_META[record.type];

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-4">
        <RecordIcon type={record.type} />
        <div className="min-w-0 flex-1">
          <h3 className="text-[18px] font-semibold text-[#141716]">{record.title}</h3>
          <p className="text-[13px] text-[#68645C]">
            {record.providerName ?? record.facilityName ?? "SureCure"}
          </p>
          <div className="mt-2">
            <StatusBadge status={record.status} size="md" />
          </div>
        </div>
      </div>

      <div className="grid gap-3 rounded-[10px] border border-[#E9E4DA] bg-[#F8F7F3] p-4 text-[13px]">
        <div className="flex items-center gap-2 text-[#57544E]">
          <Calendar className="h-4 w-4 text-[#68645C]" />
          <span>Issued: {formatDate(record.issuedAt)}</span>
        </div>
        <div className="flex items-center gap-2 text-[#57544E]">
          <FileText className="h-4 w-4 text-[#68645C]" />
          <span>Type: {meta?.label ?? record.type}</span>
        </div>
        {record.facilityName && (
          <div className="flex items-center gap-2 text-[#57544E]">
            <Activity className="h-4 w-4 text-[#68645C]" />
            <span>Facility: {record.facilityName}</span>
          </div>
        )}
      </div>

      {record.summary && (
        <div>
          <h4 className="mb-2 text-[13px] font-semibold text-[#141716]">Summary</h4>
          <p className="text-[13px] leading-relaxed text-[#57544E]">{record.summary}</p>
        </div>
      )}

      {shareMsg && (
        <div className="rounded-[10px] bg-[#D1FAE5] p-3 text-[13px] text-[#065F46]">
          {shareMsg}
        </div>
      )}

      <div className="flex flex-wrap gap-3 pt-2">
        <Button variant="primary" size="md" onClick={handleView}>
          <Eye className="mr-2 h-4 w-4" /> View
        </Button>
        <Button variant="outline" size="md" onClick={handleDownload}>
          <Download className="mr-2 h-4 w-4" /> Download
        </Button>
        <Button variant="soft" size="md" onClick={handleShare} disabled={sharing}>
          {sharing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Share2 className="mr-2 h-4 w-4" />}
          Share
        </Button>
      </div>
    </div>
  );
}

export default function ReportsClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { data, loading, error, selected, refresh, select, download, share } = usePatientRecords();

  const query = searchParams.get("q") ?? "";
  const activeFilter = (searchParams.get("type") ?? "all").toLowerCase();

  const [detailId, setDetailId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const selectedRecord = useMemo(
    () => data.find((r) => r.id === detailId) ?? selected,
    [data, detailId, selected]
  );

  const setParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value && value !== "all") {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [searchParams, router, pathname]
  );

  const filteredRecords = useMemo(() => {
    const q = query.toLowerCase().trim();
    return data.filter((r) => {
      const typeMatch = activeFilter === "all" || r.type === activeFilter;
      if (!typeMatch) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        (r.providerName?.toLowerCase().includes(q) ?? false) ||
        (r.facilityName?.toLowerCase().includes(q) ?? false) ||
        r.type.toLowerCase().includes(q)
      );
    });
  }, [data, activeFilter, query]);

  const counts = useMemo(() => {
    const out: Record<string, number> = { all: data.length };
    FILTERS.forEach((f) => {
      out[f] = data.filter((r) => r.type === f).length;
    });
    return out;
  }, [data]);

  const openDetail = useCallback(
    async (id: string) => {
      setDetailId(id);
      await select(id);
    },
    [select]
  );

  const closeDetail = useCallback(() => {
    setDetailId(null);
  }, []);

  const onSearch = useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value.trim()) {
        params.set("q", value.trim());
      } else {
        params.delete("q");
      }
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [searchParams, router, pathname]
  );

  const onUpload = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      setUploading(true);
      try {
        await addPatientRecord({
          patientId: "demo-patient",
          type: "diagnostics",
          title: file.name,
          facilityName: "Patient Upload",
          issuedAt: new Date().toISOString(),
          status: "active",
          fileName: file.name,
          mimeType: file.type,
          source: "patient-upload",
        });
        await refresh();
      } finally {
        setUploading(false);
      }
    },
    [refresh]
  );

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex h-64 items-center justify-center rounded-[16px] border border-[#E9E4DA] bg-white">
          <Loader2 className="h-8 w-8 animate-spin text-[#173F38]" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="rounded-[16px] border border-[#FEE2E2] bg-[#FEF2F2] p-6 text-center">
          <p className="text-[#C93635]">{error}</p>
          <Button variant="outline" size="md" className="mt-4" onClick={refresh}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  const hasFilters = activeFilter !== "all" || query;

  return (
    <div className="p-6">
      {/* Toolbar */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-[20px] font-semibold text-[#141716]">Medical Records</h1>
          <p className="text-[13px] text-[#68645C]">{data.length} records in your vault</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchBar
            placeholder="Search title, provider, facility, or type..."
            navigateOnSubmit={false}
            value={query}
            onChange={(e) => onSearch(e.target.value)}
            className="w-full sm:w-72"
          />
          <Button
            variant="soft"
            size="md"
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
          >
            {uploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
            Upload Record
          </Button>
          <input ref={fileRef} type="file" className="hidden" onChange={onUpload} accept=".pdf,.jpg,.jpeg,.png" />
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <FilterChip
          active={activeFilter === "all"}
          size="md"
          onClick={() => setParam("type", "all")}
        >
          All ({counts.all})
        </FilterChip>
        {FILTERS.map((filter) => (
          <FilterChip
            key={filter}
            active={activeFilter === filter}
            size="md"
            onClick={() => setParam("type", filter)}
          >
            {FILTER_LABELS[filter]} ({counts[filter] ?? 0})
          </FilterChip>
        ))}
        {hasFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.replace(pathname, { scroll: false })}
          >
            <X className="mr-1 h-4 w-4" /> Clear
          </Button>
        )}
      </div>

      {/* Records List */}
      {filteredRecords.length === 0 ? (
        <Panel padding="lg" className="text-center">
          <FileText className="mx-auto h-10 w-10 text-[#C8CAC5]" />
          <h3 className="mt-4 text-[16px] font-semibold text-[#141716]">No records found</h3>
          <p className="mt-1 text-[13px] text-[#68645C]">
            {hasFilters ? "Try changing your search or filters." : "Upload a medical record to get started."}
          </p>
          {!hasFilters && (
            <Button
              variant="primary"
              size="md"
              className="mt-4"
              onClick={() => fileRef.current?.click()}
            >
              <Upload className="mr-2 h-4 w-4" /> Upload Record
            </Button>
          )}
        </Panel>
      ) : (
        <div className="grid gap-4">
          {filteredRecords.map((record) => (
            <button
              key={record.id}
              onClick={() => openDetail(record.id)}
              className="w-full rounded-[12px] border border-[#C8CAC5] bg-white p-4 text-left transition hover:shadow-md hover:border-[#A9ACA7] focus:outline-none focus:ring-2 focus:ring-[#173F38]"
            >
              <div className="flex items-start gap-4">
                <RecordIcon type={record.type} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-[15px] font-semibold text-[#141716]">{record.title}</h3>
                      <p className="text-[13px] text-[#173F38]">{record.providerName ?? record.facilityName}</p>
                    </div>
                    <StatusBadge status={record.status} size="sm" className="shrink-0" />
                  </div>
                  <p className="mt-2 text-[12px] text-[#68645C]">
                    <span className="font-medium text-[#57544E]">{RECORD_META[record.type]?.label ?? record.type}</span>
                    <span className="mx-2">·</span>
                    <span>{formatDate(record.issuedAt)}</span>
                    {record.facilityName && record.providerName && (
                      <>
                        <span className="mx-2">·</span>
                        <span>{record.facilityName}</span>
                      </>
                    )}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Detail Dialog */}
      <Dialog
        isOpen={Boolean(selectedRecord)}
        onClose={closeDetail}
        title="Record Details"
        size="md"
      >
        {selectedRecord ? <RecordDetail record={selectedRecord} onClose={closeDetail} /> : <></>}
      </Dialog>
    </div>
  );
}
