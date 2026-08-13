"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import type { PetCareBusiness } from "@/types/discovery";
import { Phone, Navigation, MapPin } from "lucide-react";
import { getPetCareBusinessTypes, getPetCareServiceFilters, getCategoryLabel } from "@/data/medical-categories";
import { formatAddress } from "@/lib/address";
import WhatsAppConnectButton from "@/components/patient/contact/WhatsAppConnectButton";
import PageHeader from "@/components/shared/PageHeader";
import SearchBar from "@/components/shared/SearchBar";
import Panel from "@/components/shared/Panel";
import Button from "@/components/shared/Button";
import { useGooglePlaceEnrichment } from "@/lib/google-places/use-google-place-enrichment";
import DiscoveryImage from "@/components/shared/DiscoveryImage";
import { resolveDiscoveryImage } from "@/lib/media/discovery-images";
import GooglePhotoCredit from "@/components/shared/GooglePhotoCredit";
import Link from "next/link";
import { getPatientPetBusinessRoute } from "@/lib/routes/providers";
import MarketplaceInlineAdvertisement from "@/components/advertising/MarketplaceInlineAdvertisement";

export default function PetCarePage() {
  const [records, setRecords] = useState<PetCareBusiness[]>([]);
  useEffect(() => { fetch("/api/directories/pet-care").then(response => response.ok ? response.json() : Promise.reject()).then(data => setRecords(data.items ?? [])).catch(() => setRecords([])); }, []);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [service, setService] = useState("all");
  const google = useGooglePlaceEnrichment("pet-care");
  const googlePlaces = useMemo(() => new Map(google.places.map((place) => [place.localId, place])), [google.places]);

  const businessTypes = getPetCareBusinessTypes();
  const serviceFilters = getPetCareServiceFilters();

  const filtered = records.filter((b) => {
    const matchesType = type === "all" || b.type === type;
    const matchesService = service === "all" || (b.services ?? []).includes(service);
    const text = [b.name, b.type, formatAddress(b.address), ...(b.services ?? [])].join(" ").toLowerCase();
    const matchesSearch = !search || text.includes(search.toLowerCase());
    return matchesType && matchesService && matchesSearch;
  });

  const clearFilters = () => {
    setType("all");
    setService("all");
  };

  return (
    <div className="p-6">
      <PageHeader title="Pet Care" description="Pet shops, grooming, pharmacies and boarding near you" />

      <div className="mb-6">
        <SearchBar placeholder="Search pet shops, grooming, pet care..." defaultValue={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <Panel padding="md" className="mb-8 border-l-4 border-l-[#173F38]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <select value={type} onChange={(e) => setType(e.target.value)} className="h-[42px] px-4 border border-[#C8CAC5] rounded-[10px] bg-[#FAF9F6] text-[13px]">
            <option value="all">All Business Types</option>
            {businessTypes.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
          </select>
          <select value={service} onChange={(e) => setService(e.target.value)} className="h-[42px] px-4 border border-[#C8CAC5] rounded-[10px] bg-[#FAF9F6] text-[13px]">
            <option value="all">All Services</option>
            {serviceFilters.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
          <div className="flex justify-end">
            <Button variant="ghost" size="sm" onClick={clearFilters}>Clear filters</Button>
          </div>
        </div>
      </Panel>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((b, index) => {
          const place = googlePlaces.get(b.id);
          const phone = place?.phone ?? b.phone;
          const directionsUrl = place?.googleMapsUri ?? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(formatAddress(b.address))}`;
          const image = resolveDiscoveryImage({ id: b.id, entityType: b.type, localImage: b.image, googlePlacesPhoto: place?.photoUrl });
          return (
          <Fragment key={b.id}><article className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#DDDCD7] bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-[#9DB8B2]">
            <div className="relative h-[150px] w-full overflow-hidden bg-[#E9E4DA]">
              <DiscoveryImage src={image.src} entityType={b.type} alt={place?.name ?? b.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
              <GooglePhotoCredit attributions={place?.photoAttributions ?? []} />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="mb-4 min-w-0">
                <h3 className="font-bold text-[#141716] text-[16px] truncate group-hover:text-[#173F38]">{place?.name ?? b.name}</h3>
                <p className="text-[13px] text-[#57544E]">{getCategoryLabel("pet-care.business", b.type)}</p>
                {place?.rating !== undefined && <p className="text-[11px] font-medium text-[#173F38]">★ {place.rating} · {place.reviewCount ?? 0} Google reviews</p>}
              </div>
            <div className="space-y-3 mb-4 text-[13px] text-[#57544E]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 shrink-0 text-[#173F38] mt-0.5" />
                <span>{place?.formattedAddress ?? formatAddress(b.address)}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(b.services ?? []).map((s) => (
                  <span key={s} className="text-[10px] font-bold text-[#68645C] bg-[#F8F7F3] px-2 py-0.5 rounded border border-[#E9E4DA]">
                    {getCategoryLabel("pet-care.service", s)}
                  </span>
                ))}
              </div>
            </div>
            {place && (
              <div className="mb-3 text-[10px] text-[#68645C]">
                <a href={place.googleMapsUri} target="_blank" rel="noreferrer" className="font-semibold text-[#173F38] hover:underline">View source on Google Maps</a>
                {place.photoAttributions.length > 0 && <span> · Photo by {place.photoAttributions.map((a) => a.displayName).join(", ")}</span>}
              </div>
            )}
            <div className="mt-auto grid grid-cols-4 gap-2 border-t border-[#EFEDE7] pt-4">
              <Link href={getPatientPetBusinessRoute(b)} className="flex h-9 items-center justify-center rounded-[9px] bg-[#173F38] px-2 text-[11px] font-semibold text-white">View Shop</Link>
              {phone && <Button variant="outline" size="sm" className="flex-1" onClick={() => window.location.href = `tel:${phone}`}><Phone className="w-3.5 h-3.5 mr-1" />Call</Button>}
              <WhatsAppConnectButton contact={b.whatsappContact} providerId={b.id} providerName={b.name} providerType={b.type} source="pet_shop_listing" variant="icon" />
              <Button variant="outline" size="sm" className="flex-1" onClick={() => window.open(directionsUrl, "_blank", "noopener,noreferrer")}><Navigation className="w-3.5 h-3.5 mr-1" />Directions</Button>
            </div>
            </div>
          </article><MarketplaceInlineAdvertisement itemIndex={index} categoryTag="pet-care" /></Fragment>
          );
        })}
      </div>
    </div>
  );
}
