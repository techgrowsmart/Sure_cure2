"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { getLabSpecializations, getDiagnosticImagingTypes } from "@/data/medical-categories";
import { usePatientLocation } from "@/lib/patient/use-patient-location";
import { distanceInKm } from "@/lib/geo";
import { getActiveVendorSpotlights } from "@/lib/spotlight/selectors";
import MarketplaceFilterBar, { MarketplaceFiltersState } from "@/components/marketplace/MarketplaceFilterBar";
import SpotlightCarousel from "@/components/spotlight/SpotlightCarousel";
import SpotlightVendorCard from "@/components/spotlight/SpotlightVendorCard";
import FacilityMarketplaceCard from "@/components/marketplace/FacilityMarketplaceCard";
import Button from "@/components/shared/Button";
import type { DemoHospital } from "@/data/demo/hospitals";
import MarketplaceAdGrid from "@/components/advertising/MarketplaceAdGrid";

const DISTANCES = [
  { id: "<2", label: "< 2 km" },
  { id: "2-5", label: "2–5 km" },
  { id: "5-10", label: "5–10 km" },
  { id: ">10", label: "> 10 km" },
];

const RATINGS = [
  { id: "4.0+", label: "4.0+" },
  { id: "4.5+", label: "4.5+" },
  { id: "5.0", label: "5.0" },
];

function calculatedDistance(f: DemoHospital, patientLocation: { latitude: number; longitude: number }) {
  if (!f.latitude || !f.longitude) return undefined;
  return distanceInKm(patientLocation, { latitude: f.latitude, longitude: f.longitude });
}

function matchesDistance(f: DemoHospital, value: string, patientLocation: { latitude: number; longitude: number }) {
  const km = calculatedDistance(f, patientLocation);
  if (!km) return false;
  if (value === "<2") return km < 2;
  if (value === "2-5") return km >= 2 && km < 5;
  if (value === "5-10") return km >= 5 && km < 10;
  if (value === ">10") return km >= 10;
  return true;
}

function paramsToFilters(params: URLSearchParams): MarketplaceFiltersState {
  return {
    labType: (params.get("labType") ?? "").split(",").filter(Boolean),
    imaging: (params.get("imaging") ?? "").split(",").filter(Boolean),
    distance: params.get("distance") ?? "",
    rating: params.get("rating") ?? "",
    openNow: params.get("openNow") === "1",
  };
}

function filtersToParams(filters: MarketplaceFiltersState): URLSearchParams {
  const p = new URLSearchParams();
  if (Array.isArray(filters.labType) && filters.labType.length) p.set("labType", filters.labType.join(","));
  if (Array.isArray(filters.imaging) && filters.imaging.length) p.set("imaging", filters.imaging.join(","));
  if (filters.distance) p.set("distance", filters.distance as string);
  if (filters.rating) p.set("rating", filters.rating as string);
  if (filters.openNow) p.set("openNow", "1");
  return p;
}

function applyFilters(facilities: DemoHospital[], filters: MarketplaceFiltersState, patientLocation: { latitude: number; longitude: number }) {
  return facilities.filter((f) => {
    const labOk =
      !Array.isArray(filters.labType) ||
      filters.labType.length === 0 ||
      filters.labType.some((id) => (f.departmentIds ?? []).includes(id));
    const imagingOk =
      !Array.isArray(filters.imaging) ||
      filters.imaging.length === 0 ||
      filters.imaging.some((id) => (f.departmentIds ?? []).includes(id));
    const distanceOk = !filters.distance || matchesDistance(f, filters.distance as string, patientLocation);
    const ratingOk =
      !filters.rating ||
      (f.rating >=
        (filters.rating === "5.0" ? 5 : filters.rating === "4.5+" ? 4.5 : 4.0));
    const openNowOk = !filters.openNow || f.open24Hours === true;
    return labOk && imagingOk && distanceOk && ratingOk && openNowOk;
  }).sort((a, b) => (calculatedDistance(a, patientLocation) ?? Infinity) - (calculatedDistance(b, patientLocation) ?? Infinity));
}

export default function LabsPageClient({ facilities }: { facilities: DemoHospital[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const initialFilters = useMemo(() => paramsToFilters(searchParams), [searchParams]);
  const [filters, setFilters] = useState<MarketplaceFiltersState>(initialFilters);
  const mounted = useRef(false);
  const { location } = usePatientLocation();

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    const p = filtersToParams(filters);
    const url = p.toString() ? `${pathname}?${p.toString()}` : pathname;
    router.replace(url, { scroll: false });
  }, [filters, pathname, router]);

  const labTypeOptions = useMemo(() => getLabSpecializations().map((t) => ({ id: t.id, label: t.label })), []);
  const imagingOptions = useMemo(() => getDiagnosticImagingTypes().map((t) => ({ id: t.id, label: t.label })), []);

  const filterFields = useMemo(
    () => [
      { key: "labType", label: "Lab Type", type: "multi" as const, options: labTypeOptions },
      { key: "imaging", label: "Imaging", type: "multi" as const, options: imagingOptions },
      { key: "distance", label: "Distance", type: "single" as const, options: DISTANCES },
      { key: "rating", label: "Rating", type: "single" as const, options: RATINGS },
      { key: "openNow", label: "Open Now", type: "toggle" as const },
    ],
    [labTypeOptions, imagingOptions]
  );

  const base = useMemo(() => facilities.filter((f) => f.type === "laboratory" || f.type === "diagnostic-center"), [facilities]);
  const spotlightContext = { location: { city: location.city ?? "Siliguri", state: location.state ?? "West Bengal" } };
  const spotlights = useMemo(
    () =>
      getActiveVendorSpotlights(spotlightContext).filter((v) =>
        ["laboratory", "diagnostic-center"].includes(v.type)
      ),
    [spotlightContext]
  );
  const filtered = useMemo(() => applyFilters(base, filters, location), [base, filters, location]);

  const clear = () =>
    setFilters({
      labType: [],
      imaging: [],
      distance: "",
      rating: "",
      openNow: false,
    });

  return (
    <div className="p-5 sm:p-6">
      {spotlights.length > 0 && (
        <section className="mb-8" aria-label="Diagnostic Spotlight">
          <div className="mb-3 flex items-baseline gap-2">
            <h2 className="text-[18px] font-semibold text-[#141716]">Diagnostic Spotlight</h2>
            <span className="text-[12px] text-[#68645C]">Featured verified labs and diagnostic centres</span>
          </div>
          <SpotlightCarousel direction="left" duration={50} ariaLabel="Diagnostic Spotlight" className="-mx-2" gap={18}>
            {spotlights.map((vendor) => (
              <SpotlightVendorCard key={vendor.subscriptionId} vendor={vendor} />
            ))}
          </SpotlightCarousel>
        </section>
      )}

      <section className="mb-8">
        <MarketplaceFilterBar fields={filterFields} filters={filters} onChange={setFilters} />
      </section>

      <section className="mb-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[18px] font-semibold text-[#141716]">Labs &amp; Diagnostics Near You</h2>
          <Link href="/patient/labs" className="text-[13px] text-[#173F38] hover:underline">
            View All
          </Link>
        </div>
        {filtered.length > 0 ? (
          <MarketplaceAdGrid items={filtered} getKey={(facility) => facility.id} categoryTag="diagnostics" renderItem={(facility) => <FacilityMarketplaceCard facility={facility} from="labs" />} />
        ) : (
          <div className="rounded-[14px] border border-[#E9E4DA] bg-white p-8 text-center">
            <p className="text-[14px] text-[#68645C]">No matching labs or diagnostic centres found.</p>
            <p className="mt-1 text-[12px] text-[#8A8780]">Adjust filters or clear selections.</p>
            <Button variant="outline" size="sm" className="mt-4" onClick={clear}>
              Clear Filters
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}
