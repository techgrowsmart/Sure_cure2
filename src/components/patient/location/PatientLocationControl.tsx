"use client";

import { useState, useRef, useEffect } from "react";
import { MapPin, ChevronDown, Crosshair, Search, Clock, AlertCircle, Loader2 } from "lucide-react";
import { usePatientLocation } from "@/lib/patient/use-patient-location";
import { searchLocations } from "@/services/location/geocoding";
import { cn } from "@/lib/utils";
import type { PatientLocation } from "@/types/patient";

export default function PatientLocationControl() {
  const { location, loading, error, detectCurrentLocation, setManualLocation, refreshLocation, recent } = usePatientLocation();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PatientLocation[]>([]);
  const [searching, setSearching] = useState(false);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
        document.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [open]);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (!query.trim()) {
        setResults([]);
        return;
      }
      setSearching(true);
      const matches = await searchLocations(query);
      setResults(matches);
      setSearching(false);
    }, 250);
    return () => clearTimeout(timer);
  }, [query]);

  const handleSelect = async (loc: PatientLocation) => {
    await setManualLocation(loc);
    setQuery("");
    setResults([]);
    setOpen(false);
  };

  const handleDetect = async () => {
    await detectCurrentLocation();
    setOpen(false);
  };

  const handleRefresh = async () => {
    await refreshLocation();
  };

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        onClick={() => setOpen((o) => !o)}
        disabled={loading}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="hidden items-center gap-2 text-[13px] text-[#57544E] transition-colors hover:text-[#141716] disabled:opacity-50 md:flex"
      >
        <MapPin className="h-4 w-4" />
        <span className="max-w-[160px] truncate">
          {loading ? "Locating…" : location.formattedLabel}
        </span>
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div
          ref={popoverRef}
          role="dialog"
          aria-label="Location selector"
          className="absolute left-0 top-full z-50 mt-2 w-[340px] rounded-[14px] border border-[#DDDCD7] bg-white p-4 shadow-lg"
        >
          <div className="mb-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A8780]">Current Location</p>
            <div className="mt-2 flex items-start gap-3 rounded-[10px] border border-[#E9E4DA] bg-[#F8F7F3] p-3">
              <MapPin className="mt-0.5 h-4 w-4 text-[#173F38]" />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-[#141716]">{location.formattedLabel}</p>
                <p className="text-[10px] capitalize text-[#68645C]">
                  {location.source === "device" && location.accuracyMeters
                    ? `Accuracy: approximately ${Math.round(location.accuracyMeters)} m`
                    : `${location.source} location`}
                </p>
              </div>
            </div>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={handleDetect}
                disabled={loading}
                className="flex flex-1 items-center justify-center gap-2 rounded-[8px] bg-[#173F38] px-3 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-[#0B3029] disabled:opacity-60"
              >
                {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Crosshair className="h-3.5 w-3.5" />}
                Use Current Location
              </button>
              <button
                type="button"
                onClick={handleRefresh}
                disabled={loading}
                className="rounded-[8px] border border-[#C8CAC5] px-3 py-2 text-[11px] font-medium text-[#57544E] transition-colors hover:bg-[#F8F7F3] disabled:opacity-60"
              >
                Refresh
              </button>
            </div>
            {error && (
              <div className="mt-2 flex items-start gap-2 rounded-[8px] bg-[#FEF2F2] p-2 text-[11px] text-[#C93635]">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                {error}
              </div>
            )}
          </div>

          <div className="border-t border-[#E9E4DA] pt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A8780]">Choose another location</p>
            <div className="relative mt-2">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8780]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search city, area, PIN..."
                className="h-10 w-full rounded-[8px] border border-[#C8CAC5] bg-[#FAF9F6] pl-10 pr-3 text-[12px] outline-none focus:border-[#173F38] focus:ring-2 focus:ring-[#DCE9E6]"
              />
            </div>
            {searching && (
              <p className="mt-2 flex items-center gap-2 text-[11px] text-[#68645C]">
                <Loader2 className="h-3.5 w-3.5 animate-spin" /> Searching…
              </p>
            )}
            <div className="mt-2 max-h-[160px] overflow-y-auto">
              {results.map((loc) => (
                <button
                  key={loc.formattedLabel}
                  type="button"
                  onClick={() => handleSelect(loc)}
                  className="w-full rounded-[8px] px-3 py-2 text-left text-[12px] text-[#57544E] transition-colors hover:bg-[#F8F7F3]"
                >
                  {loc.formattedLabel}
                </button>
              ))}
              {query && !searching && !results.length && (
                <p className="px-3 py-2 text-[11px] text-[#68645C]">No matching cities found.</p>
              )}
            </div>
          </div>

          {recent.length > 0 && (
            <div className="mt-4 border-t border-[#E9E4DA] pt-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A8780]">Recent</p>
              <div className="mt-2 space-y-1">
                {recent.map((loc) => (
                  <button
                    key={loc.formattedLabel}
                    type="button"
                    onClick={() => handleSelect(loc)}
                    className="flex w-full items-center gap-2 rounded-[8px] px-3 py-2 text-left text-[12px] text-[#57544E] transition-colors hover:bg-[#F8F7F3]"
                  >
                    <Clock className="h-3.5 w-3.5" />
                    {loc.formattedLabel}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
