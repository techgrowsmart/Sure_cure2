"use client";

import { useState, useEffect, useCallback } from "react";
import type { PatientAppointment } from "@/types/patient";
import {
  getPatientAppointments,
  getPatientAppointment,
  cancelAppointment,
  rescheduleAppointment,
  bookAppointment,
  type BookAppointmentInput,
} from "@/services/patient/appointments";

export interface UsePatientAppointmentsResult {
  data: PatientAppointment[];
  selected: PatientAppointment | undefined;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  select: (id: string) => Promise<void>;
  cancel: (id: string, reason?: string) => Promise<void>;
  reschedule: (id: string, newScheduledStart: string) => Promise<void>;
  book: (input: BookAppointmentInput) => Promise<PatientAppointment>;
}

export function usePatientAppointments(): UsePatientAppointmentsResult {
  const [data, setData] = useState<PatientAppointment[]>([]);
  const [selected, setSelected] = useState<PatientAppointment | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const appointments = await getPatientAppointments();
      setData(appointments);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load appointments");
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
      const appointment = await getPatientAppointment(id);
      setSelected(appointment);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load appointment");
    }
  }, []);

  const cancel = useCallback(async (id: string, reason?: string) => {
    try {
      const updated = await cancelAppointment(id, reason);
      if (!updated) return;
      setData((prev) => prev.map((a) => (a.id === id ? updated : a)));
      setSelected((prev) => (prev?.id === id ? updated : prev));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to cancel appointment");
      throw err;
    }
  }, []);

  const reschedule = useCallback(async (id: string, newScheduledStart: string) => {
    try {
      const updated = await rescheduleAppointment(id, newScheduledStart);
      if (!updated) return;
      setData((prev) => prev.map((a) => (a.id === id ? updated : a)));
      setSelected((prev) => (prev?.id === id ? updated : prev));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to reschedule appointment");
      throw err;
    }
  }, []);

  const book = useCallback(async (input: BookAppointmentInput) => {
    try {
      const created = await bookAppointment(input);
      setData((prev) => [...prev, created]);
      return created;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to book appointment");
      throw err;
    }
  }, []);

  return { data, loading, error, selected, refresh, select, cancel, reschedule, book };
}
