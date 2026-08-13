"use client";

import { useEffect, useMemo, useState } from "react";
import type { BloodBank } from "@/types/discovery";
import { useRouter, useSearchParams } from "next/navigation";
import BloodBankFilterBar from "@/components/blood-banks/BloodBankFilterBar";
import BloodBankMarketplaceCard from "@/components/blood-banks/BloodBankMarketplaceCard";
import SpotlightCarousel from "@/components/spotlight/SpotlightCarousel";
import SpotlightVendorCard from "@/components/spotlight/SpotlightVendorCard";
import Button from "@/components/shared/Button";
import { getBloodBankTypes } from "@/data/medical-categories";
import { getActiveVendorSpotlights } from "@/lib/spotlight/selectors";
import { getPatientFacilityProfileRouteById } from "@/lib/routes/providers";
import { usePatientLocation } from "@/lib/patient/use-patient-location";
import { filterBloodBanks, supportsBloodBankDistance, supportsBloodBankRatings, type BloodBankFilters } from "@/services/patient/blood-banks";

function readFilters(params: URLSearchParams): BloodBankFilters {
  const distance = Number(params.get("distance"));
  const rating = Number(params.get("rating"));
  return {
    facilityTypeId: params.get("type") ?? undefined,
    serviceIds: (params.get("service") ?? "").split(",").filter(Boolean),
    open24Hours: params.get("open24") === "true" || undefined,
    distanceKm: Number.isFinite(distance) && distance > 0 ? distance : undefined,
    minimumRating: Number.isFinite(rating) && rating > 0 ? rating : undefined,
  };
}

function filtersUrl(filters: BloodBankFilters) {
  const params = new URLSearchParams();
  if (filters.facilityTypeId) params.set("type", filters.facilityTypeId);
  if (filters.serviceIds.length) params.set("service", filters.serviceIds.join(","));
  if (filters.open24Hours) params.set("open24", "true");
  if (filters.distanceKm) params.set("distance", String(filters.distanceKm));
  if (filters.minimumRating) params.set("rating", String(filters.minimumRating));
  const query = params.toString();
  return query ? `/patient/blood-banks?${query}` : "/patient/blood-banks";
}

export default function BloodBanksPageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const filters = useMemo(() => readFilters(searchParams), [searchParams]);
  const { location } = usePatientLocation();
  const [records, setRecords] = useState<BloodBank[]>([]);
  useEffect(() => { fetch("/api/directories/blood-banks", { credentials: "same-origin" }).then(response => response.ok ? response.json() : Promise.reject()).then(data => setRecords(data.items ?? [])).catch(() => setRecords([])); }, []);
  const showDistance = supportsBloodBankDistance(records);
  const showRating = supportsBloodBankRatings(records);
  const results = useMemo(() => filterBloodBanks(filters, location, records), [filters, location, records]);
  const bloodBankTypeIds = useMemo(() => new Set(getBloodBankTypes().map(type => type.id)), []);
  const spotlightContext = { location: { city: location.city ?? "Siliguri", state: location.state ?? "West Bengal" }, categoryIds: ["blood-bank"] };
  const spotlights = useMemo(() => getActiveVendorSpotlights(spotlightContext).filter(item => bloodBankTypeIds.has(item.type)), [bloodBankTypeIds, spotlightContext]);
  const change = (next: BloodBankFilters) => router.replace(filtersUrl(next), { scroll: false });
  const requestLocation = (distance?: number) => {
    if (!distance) { change({ ...filters, distanceKm: undefined }); return; }
    change({ ...filters, distanceKm: distance });
  };

  return <div className="min-w-0 overflow-x-clip p-4 sm:p-5 lg:p-6">
    {spotlights.length > 0 && <section className="mb-5 min-w-0" aria-labelledby="blood-bank-spotlight-title"><div className="mb-3 flex flex-wrap items-baseline gap-x-2"><h1 id="blood-bank-spotlight-title" className="text-[18px] font-semibold text-[#141716]">Blood Bank Spotlight</h1><span className="text-[12px] text-[#68645C]">Featured verified blood centres</span></div><SpotlightCarousel direction="left" duration={52} gap={18} ariaLabel="Blood Bank Spotlight">{spotlights.map(item => <SpotlightVendorCard key={item.subscriptionId} vendor={item} actionLabel="View Centre" hrefOverride={getPatientFacilityProfileRouteById(item.vendorId, "blood-banks")} />)}</SpotlightCarousel></section>}
    <section className="mb-5" aria-label="Filter blood banks"><BloodBankFilterBar filters={filters} resultCount={results.length} showDistance={showDistance} showRating={showRating} onChange={change} onDistanceChange={requestLocation} /></section>
    <section aria-labelledby="blood-bank-results-title"><div className="mb-4"><h2 id="blood-bank-results-title" className="text-[18px] font-semibold text-[#141716]">Blood Banks Near You</h2><p className="mt-0.5 text-[12px] text-[#77736C]">{results.length} {results.length === 1 ? "blood centre" : "blood centres"} found</p></div>{results.length ? <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">{results.map(result => <BloodBankMarketplaceCard key={result.bloodBank.id} result={result} />)}</div> : <div className="rounded-[16px] border border-[#E9E4DA] bg-[#FFFDF9] px-6 py-10 text-center"><h3 className="text-[15px] font-semibold text-[#141716]">No blood centres match these filters.</h3><p className="mt-1 text-[13px] text-[#77736C]">Try another service or expand your distance.</p><Button variant="outline" size="sm" className="mt-4" onClick={() => change({ serviceIds: [] })}>Clear Filters</Button></div>}</section>
  </div>;
}
