"use client";

import Image from "next/image";
import { Bookmark, BookmarkCheck, MapPin, Navigation, Phone, Pill, ShieldCheck } from "lucide-react";
import type { DemoPharmacy } from "@/data/demo/pharmacies";
import { useSavedProviders } from "@/lib/use-saved-providers";
import { usePatientLocation } from "@/lib/patient/use-patient-location";
import { distanceInKm } from "@/lib/geo";
import WhatsAppConnectButton from "@/components/patient/contact/WhatsAppConnectButton";
import Button from "@/components/shared/Button";
import Link from "next/link";
import { getPatientFacilityProfileRouteById } from "@/lib/routes/providers";

export default function PharmacyMarketplaceCard({
  pharmacy,
}: {
  pharmacy: DemoPharmacy;
}) {
  const { isSaved, toggleSaved } = useSavedProviders();
  const saved = isSaved("facility", pharmacy.id);
  const { location } = usePatientLocation();
  const calculatedDistance = pharmacy.latitude && pharmacy.longitude
    ? distanceInKm(location, { latitude: pharmacy.latitude, longitude: pharmacy.longitude })
    : undefined;

  return (
    <div className="group flex h-full flex-col overflow-clip rounded-[18px] border border-[#E9E4DA] bg-white shadow-[0_2px_14px_rgba(23,63,56,0.04)] transition-[border-color,box-shadow,background-color] duration-150 ease-out hover:border-[#173F38] hover:shadow-[0_6px_22px_rgba(23,63,56,0.06)]">
      <div className="relative h-[150px] w-full overflow-hidden bg-[#E9E4DA]">
        {pharmacy.image ? (
          <Image src={pharmacy.image} alt={pharmacy.name} fill className="object-cover" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-[#173F38]">
            <Pill className="h-12 w-12" />
          </span>
        )}
        <div className="absolute left-3 top-3 flex gap-2">
          {pharmacy.open24Hours && (
            <span className="rounded bg-[#173F38] px-2 py-1 text-[10px] font-semibold text-white shadow-sm">
              24/7
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => toggleSaved("facility", pharmacy.id, pharmacy.name)}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#68645C] shadow-sm hover:bg-white"
          aria-label={`${saved ? "Remove" : "Save"} ${pharmacy.name}`}
        >
          {saved ? <BookmarkCheck className="h-[18px] w-[18px] fill-[#173F38] text-[#173F38]" /> : <Bookmark className="h-[18px] w-[18px]" />}
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[16px] font-semibold text-[#141716] transition-colors group-hover:text-[#173F38]">
              {pharmacy.name}
            </h3>
            {pharmacy.verified && (
              <span className="flex shrink-0 items-center gap-1 rounded-full bg-[#DCE9E6] px-2 py-0.5 text-[10px] font-semibold text-[#173F38]">
                <ShieldCheck className="h-3 w-3" /> Verified
              </span>
            )}
          </div>
          <p className="mt-1 flex items-start gap-1.5 text-[12px] text-[#57544E]">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#173F38]" />
            {pharmacy.address}
            {calculatedDistance !== undefined && (
              <span className="ml-auto text-[#173F38]"> · {calculatedDistance < 1 ? `${Math.round(calculatedDistance * 1000)} m` : `${calculatedDistance.toFixed(1)} km`}</span>
            )}
          </p>
        </div>

        <div className="mb-3 flex flex-wrap gap-1.5">
          {pharmacy.services.slice(0, 3).map((s) => (
            <span
              key={s}
              className="rounded bg-[#F8F7F3] px-2 py-0.5 text-[11px] font-medium text-[#68645C] border border-[#E9E4DA]"
            >
              {s}
            </span>
          ))}
          {pharmacy.services.length > 3 && (
            <span className="py-0.5 text-[11px] text-[#68645C]">+{pharmacy.services.length - 3}</span>
          )}
        </div>

        <div className="mt-auto grid grid-cols-4 gap-2 pt-3">
          <Link href={getPatientFacilityProfileRouteById(pharmacy.id, "pharmacy")} className="flex h-9 items-center justify-center rounded-[9px] bg-[#173F38] px-2 text-[11px] font-semibold text-white">View</Link>
          {pharmacy.phone && (
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => window.location.href = `tel:${pharmacy.phone}`}
            >
              <Phone className="mr-1 h-3.5 w-3.5" /> Call
            </Button>
          )}
          <WhatsAppConnectButton contact={pharmacy.whatsappContact} providerId={pharmacy.id} providerName={pharmacy.name} providerType="pharmacy" source="pharmacy_listing" variant="icon" />
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() =>
              window.open(
                `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(pharmacy.mapQuery)}`,
                "_blank",
                "noopener,noreferrer"
              )
            }
          >
            <Navigation className="mr-1 h-3.5 w-3.5" /> Directions
          </Button>
        </div>
      </div>
    </div>
  );
}
