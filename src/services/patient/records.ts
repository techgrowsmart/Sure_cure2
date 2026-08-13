import type { PatientMedicalRecord, MedicalRecordStatus, MedicalRecordType, MedicalRecordSource } from "@/types/patient";
import type { DemoReport } from "@/data/demo/reports";
import { demoData } from "@/data/demo";

const RECORDS_CACHE_KEY = "surecure_patient_records";

function canUseStorage() {
  return typeof window !== "undefined";
}

function readOverrides(): Record<string, Partial<PatientMedicalRecord>> | null {
  if (!canUseStorage()) return null;
  try {
    const raw = localStorage.getItem(RECORDS_CACHE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, Partial<PatientMedicalRecord>>) : null;
  } catch {
    return null;
  }
}

function writeOverrides(overrides: Record<string, Partial<PatientMedicalRecord>>) {
  if (!canUseStorage()) return;
  localStorage.setItem(RECORDS_CACHE_KEY, JSON.stringify(overrides));
}

function toRecordType(category: string): MedicalRecordType {
  switch (category) {
    case "blood-test":
      return "blood-test";
    case "radiology":
      return "radiology";
    case "prescription":
      return "prescription";
    case "cardiology":
      return "cardiology";
    case "pathology":
      return "pathology";
    case "consultation":
      return "consultation-note";
    default:
      return "diagnostics";
  }
}

function toRecordStatus(status: string): MedicalRecordStatus {
  switch (status.toLowerCase()) {
    case "ready":
    case "final":
      return "final";
    case "pending":
      return "pending";
    default:
      return "active";
  }
}

function toSource(_category: string): MedicalRecordSource {
  return "facility";
}

function normalizeDemoReport(r: DemoReport): PatientMedicalRecord {
  const issuedAt = new Date(r.date).toISOString();

  return {
    id: r.id,
    patientId: r.patientId,
    type: toRecordType(r.category),
    title: r.title,
    providerId: undefined,
    facilityId: r.facilityId,
    providerName: r.provider,
    facilityName: r.facilityName,
    issuedAt,
    status: toRecordStatus(r.status),
    summary: r.summary,
    fileId: r.viewUrl ? r.id : undefined,
    fileName: r.viewUrl ? r.title.replace(/\s+/g, "_") + ".pdf" : undefined,
    mimeType: r.viewUrl ? "application/pdf" : undefined,
    source: toSource(r.category),
    createdAt: issuedAt,
    updatedAt: issuedAt,
  };
}

function getAll(): PatientMedicalRecord[] {
  const overrides = readOverrides() ?? {};
  return demoData.reports.map((r) => {
    const normalized = normalizeDemoReport(r);
    const override = overrides[normalized.id];
    return override ? { ...normalized, ...override } : normalized;
  });
}

export async function getPatientRecords(): Promise<PatientMedicalRecord[]> {
  return getAll();
}

export async function getPatientRecord(id: string): Promise<PatientMedicalRecord | undefined> {
  return getAll().find((r) => r.id === id);
}

export async function addPatientRecord(
  record: Omit<PatientMedicalRecord, "id" | "createdAt" | "updatedAt">
): Promise<PatientMedicalRecord> {
  const now = new Date().toISOString();
  const newRecord: PatientMedicalRecord = {
    ...record,
    id: `rep-${Date.now()}`,
    createdAt: now,
    updatedAt: now,
  };

  const overrides = readOverrides() ?? {};
  overrides[newRecord.id] = newRecord;
  writeOverrides(overrides);

  return newRecord;
}

export async function viewRecord(record: PatientMedicalRecord): Promise<string | undefined> {
  if (!record.fileId || !record.fileName) return undefined;
  const demo = demoData.reports.find((r) => r.id === record.id);
  return demo?.viewUrl;
}

export async function downloadRecord(record: PatientMedicalRecord): Promise<void> {
  const url = await viewRecord(record);
  if (!url) return;

  const a = document.createElement("a");
  a.href = url;
  a.download = record.fileName ?? "record.pdf";
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

export interface ShareRecordResult {
  success: boolean;
  message: string;
}

export async function shareRecord(record: PatientMedicalRecord): Promise<ShareRecordResult> {
  const shareData: ShareData = {
    title: record.title,
    text: `Medical record from ${record.providerName ?? record.facilityName ?? "SureCure"}: ${record.title}`,
    url: window.location.origin + "/patient/records",
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
      return { success: true, message: "Shared successfully" };
    } catch (error) {
      return { success: false, message: error instanceof Error ? error.message : "Share cancelled" };
    }
  }

  try {
    await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
    return { success: true, message: "Link copied to clipboard" };
  } catch {
    return { success: false, message: "Unable to share or copy link" };
  }
}
