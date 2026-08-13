"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { PatientProfile, CommunicationPreferences, EmergencyContact } from "@/types/patient";
import {
  getCurrentPatientProfile,
  updatePatientProfile,
  updateEmergencyContact,
  updateCommunicationPreferences,
  uploadPatientProfilePhoto,
} from "@/services/patient/profile";

export interface PatientProfileContextValue {
  data: PatientProfile | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  update: (updates: Partial<PatientProfile>) => Promise<void>;
  updateEmergency: (contact?: EmergencyContact) => Promise<void>;
  updatePreferences: (preferences: CommunicationPreferences) => Promise<void>;
  uploadPhoto: (file: File) => Promise<void>;
}

const PatientProfileContext = createContext<PatientProfileContextValue | undefined>(undefined);

export function PatientProfileProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PatientProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const profile = await getCurrentPatientProfile();
      setData(profile);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load profile");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Data must be loaded on mount; the fetch is async and guarded by loading state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refresh();
  }, [refresh]);

  const update = useCallback(async (updates: Partial<PatientProfile>) => {
    try {
      const updated = await updatePatientProfile(updates);
      setData(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update profile");
      throw err;
    }
  }, []);

  const updateEmergency = useCallback(async (contact?: EmergencyContact) => {
    try {
      const updated = await updateEmergencyContact(contact);
      setData(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update emergency contact");
      throw err;
    }
  }, []);

  const updatePreferences = useCallback(async (preferences: CommunicationPreferences) => {
    try {
      const updated = await updateCommunicationPreferences(preferences);
      setData(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update preferences");
      throw err;
    }
  }, []);

  const uploadPhoto = useCallback(async (file: File) => {
    try {
      const updated = await uploadPatientProfilePhoto(file);
      setData(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to upload photo");
      throw err;
    }
  }, []);

  const value: PatientProfileContextValue = {
    data,
    loading,
    error,
    refresh,
    update,
    updateEmergency,
    updatePreferences,
    uploadPhoto,
  };

  return (
    <PatientProfileContext.Provider value={value}>
      {children}
    </PatientProfileContext.Provider>
  );
}

export function usePatientProfile(): PatientProfileContextValue {
  const ctx = useContext(PatientProfileContext);
  if (!ctx) {
    throw new Error("usePatientProfile must be used within a PatientProfileProvider");
  }
  return ctx;
}
