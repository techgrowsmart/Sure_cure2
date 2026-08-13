"use client";

import { useEffect, useState, useMemo } from "react";
import { usePatientLocation } from "@/lib/patient/use-patient-location";
import { distanceInKm } from "@/lib/geo";
import SearchBar from "@/components/shared/SearchBar";
import PageHeader from "@/components/shared/PageHeader";
import PharmacyMarketplaceCard from "@/components/marketplace/PharmacyMarketplaceCard";
import type { DemoPharmacy } from "@/data/demo/pharmacies";

function calculatedDistance(pharmacy: DemoPharmacy, patientLocation: { latitude: number; longitude: number }) {
  if (!pharmacy.latitude || !pharmacy.longitude) return undefined;
  return distanceInKm(patientLocation, { latitude: pharmacy.latitude, longitude: pharmacy.longitude });
}

function matchesSearch(pharmacy: DemoPharmacy, query: string) {
  if (!query) return true;
  const q = query.toLowerCase();
  return (
    pharmacy.name.toLowerCase().includes(q) ||
    pharmacy.address.toLowerCase().includes(q) ||
    pharmacy.services.some((s) => s.toLowerCase().includes(q))
  );
}

export default function PharmacyPageClient() {
  const [pharmacies, setPharmacies] = useState<DemoPharmacy[]>([]);
  useEffect(() => { fetch("/api/directories/pharmacy").then(response => response.ok ? response.json() : Promise.reject()).then(data => setPharmacies(data.items ?? [])).catch(() => setPharmacies([])); }, []);
  const [search, setSearch] = useState("");
  const [openNow, setOpenNow] = useState(false);
  const [delivery, setDelivery] = useState(false);
  const { location } = usePatientLocation();

  const filtered = useMemo(
    () =>
      pharmacies
        .filter((p) => {
          const searchOk = matchesSearch(p, search);
          const openOk = !openNow || p.open24Hours;
          const deliveryOk = !delivery || p.services.includes("home-delivery");
          return searchOk && openOk && deliveryOk;
        })
        .sort((a, b) => (calculatedDistance(a, location) ?? Infinity) - (calculatedDistance(b, location) ?? Infinity)),
    [pharmacies, search, openNow, delivery, location],
  );

  return (
    <div className="p-5 sm:p-6">
      <PageHeader
        title="Pharmacy Marketplace"
        description="Verified pharmacies and medical stores near you"
      />

      <div className="mb-6">
        <SearchBar
          placeholder="Search pharmacies, medicines, services..."
          value={search}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
        />
      </div>

      <div className="mb-6 flex flex-wrap gap-3">
        <label className="inline-flex items-center gap-2 rounded-[10px] border border-[#C8CAC5] bg-white px-4 py-2 text-[13px]">
          <input
            type="checkbox"
            checked={openNow}
            onChange={(e) => setOpenNow(e.target.checked)}
            className="h-4 w-4 accent-[#173F38]"
          />
          Open 24/7
        </label>
        <label className="inline-flex items-center gap-2 rounded-[10px] border border-[#C8CAC5] bg-white px-4 py-2 text-[13px]">
          <input
            type="checkbox"
            checked={delivery}
            onChange={(e) => setDelivery(e.target.checked)}
            className="h-4 w-4 accent-[#173F38]"
          />
          Home Delivery
        </label>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((pharmacy) => (
            <PharmacyMarketplaceCard key={pharmacy.id} pharmacy={pharmacy} />
          ))}
        </div>
      ) : (
        <div className="rounded-[14px] border border-[#E9E4DA] bg-white p-8 text-center">
          <p className="text-[14px] text-[#68645C]">No matching pharmacies found.</p>
          <p className="mt-1 text-[12px] text-[#8A8780]">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
