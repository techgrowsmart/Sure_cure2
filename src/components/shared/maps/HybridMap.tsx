"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Crosshair, ExternalLink, Layers3, LoaderCircle, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

type Coordinates = { latitude: number; longitude: number };

interface HybridMapProps {
  query?: string;
  coordinates?: Coordinates;
  zoom?: number;
  title?: string;
  className?: string;
  showLocate?: boolean;
  overlay?: ReactNode;
}

function mapUrl(query: string, zoom: number) {
  const params = new URLSearchParams({ q: query, z: String(zoom), t: "h", output: "embed" });
  return `https://maps.google.com/maps?${params.toString()}`;
}

function externalMapUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** Shared keyless prototype map. Replace the embed with an authenticated Maps SDK for live fleet telemetry. */
export default function HybridMap({
  query = "healthcare providers near Mumbai, India",
  coordinates,
  zoom = 13,
  title = "Interactive hybrid map",
  className,
  showLocate = true,
  overlay,
}: HybridMapProps) {
  const [currentCoordinates, setCurrentCoordinates] = useState<Coordinates>();
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState("");
  const activeCoordinates = coordinates ?? currentCoordinates;
  const activeQuery = activeCoordinates
    ? `${activeCoordinates.latitude},${activeCoordinates.longitude}`
    : query;
  const src = useMemo(() => mapUrl(activeQuery, zoom), [activeQuery, zoom]);

  const locate = () => {
    if (!navigator.geolocation) {
      setLocationError("Location is unavailable in this browser.");
      return;
    }
    setLocating(true);
    setLocationError("");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setCurrentCoordinates({ latitude: coords.latitude, longitude: coords.longitude });
        setLocating(false);
      },
      () => {
        setLocationError("Location permission was not granted.");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 },
    );
  };

  return (
    <section className={cn("relative isolate min-h-[260px] overflow-hidden rounded-[14px] bg-[#173F38]", className)} aria-label={title}>
      <iframe
        key={src}
        title={title}
        src={src}
        className="absolute inset-0 h-full w-full border-0"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/35 to-transparent" />
      <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 rounded-[9px] border border-white/20 bg-[#0B3029]/90 px-3 py-2 text-[11px] font-semibold text-white shadow-lg backdrop-blur-md">
        <Layers3 className="h-3.5 w-3.5 text-[#C7E8E1]" /> Live hybrid map
      </div>
      <div className="absolute right-3 top-3 flex gap-2">
        {showLocate && (
          <button type="button" onClick={locate} disabled={locating} aria-label="Use my current location" className="flex h-9 w-9 items-center justify-center rounded-[9px] border border-white/30 bg-white/95 text-[#173F38] shadow-lg transition-transform duration-150 hover:scale-105 disabled:opacity-70">
            {locating ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Crosshair className="h-4 w-4" />}
          </button>
        )}
        <a href={externalMapUrl(activeQuery)} target="_blank" rel="noreferrer" aria-label="Open in Google Maps" className="flex h-9 w-9 items-center justify-center rounded-[9px] border border-white/30 bg-white/95 text-[#173F38] shadow-lg transition-transform duration-150 hover:scale-105">
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
      {locationError && <div role="status" className="absolute bottom-3 left-3 rounded-[8px] bg-white/95 px-3 py-2 text-[11px] text-[#57544E] shadow-lg"><MapPin className="mr-1.5 inline h-3.5 w-3.5 text-[#C93635]" />{locationError}</div>}
      {overlay}
    </section>
  );
}
