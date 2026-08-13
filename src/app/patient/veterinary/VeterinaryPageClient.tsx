"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import type { VeterinaryProvider } from "@/types";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { usePatientLocation } from "@/lib/patient/use-patient-location";
import { distanceInKm } from "@/lib/geo";
import { getActiveVeterinarianSpotlights } from "@/lib/spotlight/selectors";
import SpotlightCarousel from "@/components/spotlight/SpotlightCarousel";
import VetSpotlightCard from "@/components/veterinary/VetSpotlightCard";
import VeterinaryFilters, { VeterinaryFiltersState } from "@/components/veterinary/VeterinaryFilters";
import VeterinaryProviderCard from "@/components/veterinary/VeterinaryProviderCard";
import { useGooglePlaceEnrichment } from "@/lib/google-places/use-google-place-enrichment";
import MarketplaceAdGrid from "@/components/advertising/MarketplaceAdGrid";

function paramsToFilters(params: URLSearchParams): VeterinaryFiltersState {
  return {
    animalType: (params.get("animalType") ?? "").split(",").filter(Boolean),
    specialty: (params.get("specialty") ?? "").split(",").filter(Boolean),
    service: (params.get("service") ?? "").split(",").filter(Boolean),
    distance: params.get("distance") ?? "",
    rating: params.get("rating") ?? "",
    openNow: params.get("openNow") === "1",
    emergency: params.get("emergency") === "1",
  };
}

function filtersToParams(filters: VeterinaryFiltersState): URLSearchParams {
  const p = new URLSearchParams();
  if (filters.animalType.length) p.set("animalType", filters.animalType.join(","));
  if (filters.specialty.length) p.set("specialty", filters.specialty.join(","));
  if (filters.service.length) p.set("service", filters.service.join(","));
  if (filters.distance) p.set("distance", filters.distance);
  if (filters.rating) p.set("rating", filters.rating);
  if (filters.openNow) p.set("openNow", "1");
  if (filters.emergency) p.set("emergency", "1");
  return p;
}

function calculatedDistance(v: VeterinaryProvider, patientLocation: { latitude: number; longitude: number }) {
  if (!v.coordinates) return undefined;
  return distanceInKm(patientLocation, v.coordinates);
}

function matchesDistance(v: VeterinaryProvider, value: string, patientLocation: { latitude: number; longitude: number }) {
  const km = calculatedDistance(v, patientLocation);
  if (!km) return false;
  if (value === "<2") return km < 2;
  if (value === "2-5") return km >= 2 && km < 5;
  if (value === "5-10") return km >= 5 && km < 10;
  if (value === ">10") return km >= 10;
  return true;
}

function applyFilters(vets: VeterinaryProvider[], filters: VeterinaryFiltersState, patientLocation: { latitude: number; longitude: number }) {
  return vets.filter((v) => {
    const matchAnimal = filters.animalType.length === 0 || filters.animalType.some((id) => v.animalTypeIds.includes(id));
    const matchSpecialty = filters.specialty.length === 0 || filters.specialty.some((id) => v.specializationIds.includes(id));
    const matchService = filters.service.length === 0 || filters.service.some((id) => v.serviceTypeIds.includes(id));
    const matchOpen = !filters.openNow || v.open24Hours === true;
    const matchEmergency = !filters.emergency || v.emergencyAvailable === true || v.serviceTypeIds.includes("emergency-veterinary-care");
    const matchRating =
      !filters.rating ||
      (v.rating !== undefined &&
        (filters.rating === "5.0" ? v.rating >= 5 : filters.rating === "4.5+" ? v.rating >= 4.5 : v.rating >= 4.0));
    const matchDistance = !filters.distance || matchesDistance(v, filters.distance, patientLocation);
    return matchAnimal && matchSpecialty && matchService && matchOpen && matchEmergency && matchRating && matchDistance;
  }).sort((a, b) => (calculatedDistance(a, patientLocation) ?? Infinity) - (calculatedDistance(b, patientLocation) ?? Infinity));
}

function isClinic(v: VeterinaryProvider) {
  return (
    v.name.toLowerCase().includes("clinic") ||
    v.open24Hours === true ||
    v.serviceTypeIds.includes("emergency-veterinary-care") ||
    v.emergencyAvailable === true
  );
}

export default function VeterinaryPageClient() {
  const [records, setRecords] = useState<VeterinaryProvider[]>([]);
  useEffect(() => { fetch("/api/directories/veterinary").then(response => response.ok ? response.json() : Promise.reject()).then(data => setRecords(data.items ?? [])).catch(() => setRecords([])); }, []);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const initialFilters = useMemo(() => paramsToFilters(searchParams), [searchParams]);
  const [filters, setFilters] = useState<VeterinaryFiltersState>(initialFilters);
  const mounted = useRef(false);
  const { location } = usePatientLocation();
  const google = useGooglePlaceEnrichment("veterinary");
  const googlePlaces = useMemo(() => new Map(google.places.map((place) => [place.localId, place])), [google.places]);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    const p = filtersToParams(filters);
    const url = p.toString() ? `${pathname}?${p.toString()}` : pathname;
    router.replace(url, { scroll: false });
  }, [filters, pathname, router]);

  const spotlightContext = { location: { city: location.city ?? "Siliguri", state: location.state ?? "West Bengal" } };
  const vetSpotlights = useMemo(
    () => getActiveVeterinarianSpotlights(spotlightContext),
    [spotlightContext],
  );

  const filtered = useMemo(() => applyFilters(records, filters, location), [records, filters, location]);
  const clinics = useMemo(() => filtered.filter(isClinic), [filtered]);
  const doctors = useMemo(() => filtered.filter((v) => !isClinic(v)), [filtered]);
  const emergency = useMemo(
    () => records.filter((v) => v.emergencyAvailable === true || v.open24Hours === true),
    [records],
  );

  return (
    <div className="p-5 sm:p-6">
      {/* Vet Doctor Spotlight */}
      {vetSpotlights.length > 0 && (
        <section className="mb-8" aria-label="Vet Doctor Spotlight">
          <div className="mb-3 flex items-center gap-2">
            <h2 className="text-[18px] font-semibold text-[#141716]">Vet Doctor Spotlight</h2>
            <span className="ml-2 text-[12px] text-[#68645C]">Featured verified professionals</span>
          </div>
          <SpotlightCarousel direction="left" duration={50} ariaLabel="Vet Doctor Spotlight" className="-mx-2" gap={18}>
            {vetSpotlights.map((vet) => (
              <VetSpotlightCard key={vet.subscriptionId} vet={vet} />
            ))}
          </SpotlightCarousel>
        </section>
      )}

      {/* Compact Filters */}
      <section className="mb-8">
        <VeterinaryFilters filters={filters} onChange={setFilters} />
      </section>

      {/* Veterinary Doctors Near You */}
      <section className="mb-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[18px] font-semibold text-[#141716]">Veterinary Doctors Near You</h2>
          <Link href="/patient/veterinary" className="text-[13px] text-[#173F38] hover:underline flex items-center gap-1">
            View All <ChevronRight className="w-[14px] h-[14px]" />
          </Link>
        </div>
        {doctors.length > 0 ? (
          <MarketplaceAdGrid items={doctors} getKey={(vet) => vet.id} categoryTag="pet-care" renderItem={(vet) => <VeterinaryProviderCard vet={vet} googlePlace={googlePlaces.get(vet.id)} />} />
        ) : (
          <div className="rounded-[14px] border border-[#E9E4DA] bg-white p-6 text-center text-[14px] text-[#68645C]">
            No veterinary doctors match your filters.
          </div>
        )}
      </section>

      {/* Veterinary Clinics */}
      {clinics.length > 0 && (
        <section className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-[18px] font-semibold text-[#141716]">Veterinary Clinics</h2>
          </div>
          <MarketplaceAdGrid items={clinics} getKey={(vet) => vet.id} categoryTag="pet-care" renderItem={(vet) => <VeterinaryProviderCard vet={vet} googlePlace={googlePlaces.get(vet.id)} />} />
        </section>
      )}

      {/* Emergency Vet */}
      {emergency.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-4 text-[18px] font-semibold text-[#C93635] flex items-center gap-2">
            <ShieldCheck className="h-5 w-5" /> Emergency Veterinary Care
          </h2>
          <MarketplaceAdGrid items={emergency} getKey={(vet) => `emergency-${vet.id}`} categoryTag="pet-care" itemsPerAd={4} className="grid grid-cols-1 gap-5 lg:grid-cols-2" renderItem={(vet) => <VeterinaryProviderCard vet={vet} googlePlace={googlePlaces.get(vet.id)} />} />
        </section>
      )}

      {/* Pet Care cross-link */}
      <section className="mb-8 rounded-[16px] border border-[#E9E4DA] bg-[#FAF9F6] p-5 sm:p-6">
        <h3 className="text-[16px] font-semibold text-[#141716]">Looking for pet supplies or grooming?</h3>
        <p className="mt-1 text-[13px] text-[#57544E]">Explore pet shops, grooming, and other pet services near you.</p>
        <Link
          href="/patient/pet-care"
          className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#173F38] hover:underline"
        >
          Explore Pet Care <ChevronRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
