"use client";

import { useState, useEffect, useCallback } from "react";
import type { PatientMedicalRecord } from "@/types/patient";
import {
  getPatientRecords,
  getPatientRecord,
  viewRecord,
  downloadRecord,
  shareRecord,
  type ShareRecordResult,
} from "@/services/patient/records";

export interface UsePatientRecordsResult {
  data: PatientMedicalRecord[];
  selected: PatientMedicalRecord | undefined;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  select: (id: string) => Promise<void>;
  view: (record: PatientMedicalRecord) => Promise<string | undefined>;
  download: (record: PatientMedicalRecord) => Promise<void>;
  share: (record: PatientMedicalRecord) => Promise<ShareRecordResult>;
}

export function usePatientRecords(): UsePatientRecordsResult {
  const [data, setData] = useState<PatientMedicalRecord[]>([]);
  const [selected, setSelected] = useState<PatientMedicalRecord | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const records = await getPatientRecords();
      setData(records);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load records");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Data must be loaded on mount; the fetch is async and guarded by loading state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refresh();
  }, [refresh]);

  const select = useCallback(async (id: string) => {
    try {
      const record = await getPatientRecord(id);
      setSelected(record);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load record");
    }
  }, []);

  const view = useCallback(async (record: PatientMedicalRecord) => {
    return viewRecord(record);
  }, []);

  const download = useCallback(async (record: PatientMedicalRecord) => {
    try {
      await downloadRecord(record);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to download record");
      throw err;
    }
  }, []);

  const share = useCallback(async (record: PatientMedicalRecord) => {
    try {
      return await shareRecord(record);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to share record");
      throw err;
    }
  }, []);

  return { data, loading, error, selected, refresh, select, view, download, share };
}
