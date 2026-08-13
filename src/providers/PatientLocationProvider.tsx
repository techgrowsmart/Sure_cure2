"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  type ReactNode,
} from "react";
import type { PatientLocation } from "@/types/patient";
import { usePatientProfile } from "@/lib/patient/use-patient-profile";
import {
  reverseGeocodeCoordinates,
  buildFallbackLocation,
} from "@/services/location/geocoding";
import { MANUAL_LOCATIONS, toPatientLocation } from "@/services/location/locations";

const STORAGE_KEY = "surecure_patient_discovery_location";
const RECENT_KEY = "surecure_patient_recent_locations";

export interface PatientLocationContextValue {
  location: PatientLocation;
  loading: boolean;
  error: string | null;
  detectCurrentLocation: () => Promise<void>;
  setManualLocation: (location: PatientLocation) => Promise<void>;
  clearLocation: () => Promise<void>;
  refreshLocation: () => Promise<void>;
  setLocationPermissions: (enabled: boolean) => Promise<void>;
  recent: PatientLocation[];
}

const PatientLocationContext = createContext<PatientLocationContextValue | undefined>(undefined);

function canUseStorage() {
  return typeof window !== "undefined";
}

function readStored(): PatientLocation | null {
  if (!canUseStorage()) return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PatientLocation;
  } catch {
    return null;
  }
}

function writeStored(location: PatientLocation) {
  if (!canUseStorage()) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(location));
}

function readRecent(): PatientLocation[] {
  if (!canUseStorage()) return [];
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as PatientLocation[];
  } catch {
    return [];
  }
}

function writeRecent(recent: PatientLocation[]) {
  if (!canUseStorage()) return;
  localStorage.setItem(RECENT_KEY, JSON.stringify(recent.slice(0, 5)));
}

function locationFromProfile(
  city?: string,
  state?: string,
  postalCode?: string,
): PatientLocation | undefined {
  const q = (city || "").trim().toLowerCase();
  const s = (state || "").trim().toLowerCase();
  const pin = (postalCode || "").trim();
  const entry = MANUAL_LOCATIONS.find((loc) => {
    if (pin && loc.postalCodes?.includes(pin)) return true;
    const cityMatch = q && normalizeQuery(loc.city) === q;
    const stateMatch = s && normalizeQuery(loc.state) === s;
    return cityMatch || (cityMatch && stateMatch);
  });
  if (!entry) return undefined;
  return toPatientLocation(entry, "profile");
}

function normalizeQuery(value: string) {
  return value.toLowerCase().replace(/\s+/g, " ");
}

export function PatientLocationProvider({ children }: { children: ReactNode }) {
  const { data: profile, update } = usePatientProfile();
  const [location, setLocation] = useState<PatientLocation>(buildFallbackLocation());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [recent, setRecent] = useState<PatientLocation[]>([]);

  const initialize = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const stored = readStored();
      if (stored) {
        setLocation(stored);
      } else if (profile) {
        const fromProfile = locationFromProfile(profile.city, profile.state, profile.postalCode);
        setLocation(fromProfile ?? buildFallbackLocation());
      } else {
        setLocation(buildFallbackLocation());
      }
      setRecent(readRecent());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load location");
      setLocation(buildFallbackLocation());
    } finally {
      setLoading(false);
    }
  }, [profile]);

  useEffect(() => {
    // One-time hydration of stored/fallback location.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void initialize();
  }, [initialize]);

  useEffect(() => {
    writeStored(location);
  }, [location]);

  const detectCurrentLocation = useCallback(async () => {
    setLoading(true);
    setError(null);
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      setError("Location is unavailable in this browser.");
      setLoading(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const loc = await reverseGeocodeCoordinates(coords.latitude, coords.longitude);
          loc.accuracyMeters = coords.accuracy;
          setLocation(loc);
        } catch (err) {
          setError(err instanceof Error ? err.message : "Could not resolve location.");
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        let message = "Unable to detect location.";
        if (err.code === err.PERMISSION_DENIED) message = "Location access is off. Choose your location manually.";
        if (err.code === err.POSITION_UNAVAILABLE) message = "Current location is unavailable. Choose a location manually.";
        if (err.code === err.TIMEOUT) message = "We couldn't detect your location. Try again or choose manually.";
        setError(message);
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 300000 },
    );
  }, []);

  const setManualLocation = useCallback(async (loc: PatientLocation) => {
    setError(null);
    setLocation(loc);
    setRecent((prev) => {
      const next = [loc, ...prev.filter((r) => r.formattedLabel !== loc.formattedLabel)];
      const trimmed = next.slice(0, 5);
      writeRecent(trimmed);
      return trimmed;
    });
  }, []);

  const clearLocation = useCallback(async () => {
    setError(null);
    const fromProfile = profile
      ? locationFromProfile(profile.city, profile.state, profile.postalCode)
      : undefined;
    setLocation(fromProfile ?? buildFallbackLocation());
    setRecent([]);
    if (canUseStorage()) {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(RECENT_KEY);
    }
  }, [profile]);

  const refreshLocation = useCallback(async () => {
    const stored = readStored();
    if (stored?.source === "device" && profile?.locationPermissions !== false) {
      await detectCurrentLocation();
    } else if (stored) {
      setLocation(stored);
    } else {
      await detectCurrentLocation();
    }
  }, [detectCurrentLocation, profile?.locationPermissions]);

  const setLocationPermissions = useCallback(async (enabled: boolean) => {
    if (!profile) return;
    await update({ locationPermissions: enabled });
    if (!enabled) {
      await refreshLocation();
    }
  }, [profile, update, refreshLocation]);

  const value = useMemo<PatientLocationContextValue>(
    () => ({
      location,
      loading,
      error,
      detectCurrentLocation,
      setManualLocation,
      clearLocation,
      refreshLocation,
      setLocationPermissions,
      recent,
    }),
    [location, loading, error, detectCurrentLocation, setManualLocation, clearLocation, refreshLocation, setLocationPermissions, recent],
  );

  return (
    <PatientLocationContext.Provider value={value}>
      {children}
    </PatientLocationContext.Provider>
  );
}

export function usePatientLocation(): PatientLocationContextValue {
  const ctx = useContext(PatientLocationContext);
  if (!ctx) throw new Error("usePatientLocation must be used within a PatientLocationProvider");
  return ctx;
}
