"use client";

import Image from "next/image";
import Link from "next/link";
import { Bookmark, BookmarkCheck, Bed, Building2, MapPin, Navigation, ShieldCheck } from "lucide-react";
import type { DemoHospital } from "@/data/demo/hospitals";
import { getCategoryLabel } from "@/data/medical-categories";
import { useSavedProviders } from "@/lib/use-saved-providers";
import { usePatientLocation } from "@/lib/patient/use-patient-location";
import { distanceInKm } from "@/lib/geo";
import { getPatientFacilityProfileRouteById } from "@/lib/routes/providers";
import Button from "@/components/shared/Button";
import Rating from "@/components/shared/Rating";
import WhatsAppConnectButton from "@/components/patient/contact/WhatsAppConnectButton";

function typeDisplay(facility: DemoHospital) {
  const canonical = facility.hospitalTypeId
    ? getCategoryLabel("hospital.type", facility.hospitalTypeId)
    : undefined;
  if (canonical) return canonical;
  return facility.type
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function locality(address: string) {
  return address.split(",").slice(0, 3).join(",").trim();
}

export default function FacilityMarketplaceCard({
  facility,
  from,
}: {
  facility: DemoHospital;
  from: "hospitals" | "labs";
}) {
  const { isSaved, toggleSaved } = useSavedProviders();
  const saved = isSaved("facility", facility.id);
  const profileRoute = getPatientFacilityProfileRouteById(facility.id, from);
  const { location } = usePatientLocation();
  const calculatedDistance = facility.latitude && facility.longitude
    ? distanceInKm(location, { latitude: facility.latitude, longitude: facility.longitude })
    : undefined;
  const hasRating = (facility.rating ?? 0) > 0 && (facility.reviewCount ?? 0) > 0;

  return (
    <div className="group flex h-full flex-col overflow-clip rounded-[18px] border border-[#E9E4DA] bg-white shadow-[0_2px_14px_rgba(23,63,56,0.04)] transition-[border-color,box-shadow,background-color] duration-150 ease-out hover:border-[#173F38] hover:shadow-[0_6px_22px_rgba(23,63,56,0.06)]">
      <div className="relative h-[150px] w-full overflow-hidden bg-[#E9E4DA]">
        {facility.image ? (
          <Image src={facility.image} alt={facility.name} fill className="object-cover" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-[#173F38]">
            <Building2 className="h-12 w-12" />
          </span>
        )}
        <div className="absolute left-3 top-3 flex gap-2">
          {facility.emergencyAvailable && (
            <span className="rounded bg-[#C93635] px-2 py-1 text-[10px] font-semibold text-white shadow-sm">
              Emergency
            </span>
          )}
          {facility.open24Hours && (
            <span className="rounded bg-[#173F38] px-2 py-1 text-[10px] font-semibold text-white shadow-sm">
              24/7
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => toggleSaved("facility", facility.id, facility.name)}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#68645C] shadow-sm hover:bg-white"
          aria-label={`${saved ? "Remove" : "Save"} ${facility.name}`}
        >
          {saved ? <BookmarkCheck className="h-[18px] w-[18px] fill-[#173F38] text-[#173F38]" /> : <Bookmark className="h-[18px] w-[18px]" />}
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[16px] font-semibold text-[#141716] transition-colors group-hover:text-[#173F38]">
              {facility.name}
            </h3>
            {facility.verified && (
              <span className="flex shrink-0 items-center gap-1 rounded-full bg-[#DCE9E6] px-2 py-0.5 text-[10px] font-semibold text-[#173F38]">
                <ShieldCheck className="h-3 w-3" /> Verified
              </span>
            )}
          </div>
          <p className="text-[13px] font-medium text-[#173F38]">{typeDisplay(facility)}</p>
          <p className="mt-1 flex items-start gap-1.5 text-[12px] text-[#57544E]">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#173F38]" />
            {locality(facility.address)}
            {calculatedDistance !== undefined && (
              <span className="ml-auto text-[#173F38]"> · {calculatedDistance < 1 ? `${Math.round(calculatedDistance * 1000)} m` : `${calculatedDistance.toFixed(1)} km`}</span>
            )}
          </p>
        </div>

        <div className="mb-3 flex items-center gap-3 text-[12px] text-[#57544E]">
          {hasRating && <Rating rating={facility.rating} reviewCount={facility.reviewCount} size="sm" />}
          {facility.beds ? (
            <span className="flex items-center gap-1">
              <Bed className="h-3.5 w-3.5" /> {facility.beds} beds
            </span>
          ) : null}
        </div>

        {facility.specialties && facility.specialties.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-1.5">
            {facility.specialties.slice(0, 3).map((s) => (
              <span
                key={s}
                className="rounded bg-[#F8F7F3] px-2 py-0.5 text-[11px] font-medium text-[#68645C] border border-[#E9E4DA]"
              >
                {s}
              </span>
            ))}
            {facility.specialties.length > 3 && (
              <span className="py-0.5 text-[11px] text-[#68645C]">+{facility.specialties.length - 3}</span>
            )}
          </div>
        )}

        <div className="mt-auto flex items-center gap-2 pt-3">
          <WhatsAppConnectButton contact={facility.whatsappContact} providerId={facility.id} providerName={facility.name} providerType={facility.type} source={`${from === "labs" ? "lab" : "hospital"}_listing`} variant="icon" />
          <Link
            href={profileRoute}
            className="flex h-9 flex-1 items-center justify-center rounded-[9px] border border-[#C8CAC5] bg-white text-[12px] font-semibold text-[#141716] hover:border-[#173F38] hover:text-[#173F38]"
          >
            {from === "labs" ? "View Details" : "View Facility"}
          </Link>
          <Button
            variant="primary"
            size="sm"
            className="flex-1"
            onClick={() =>
              window.open(
                `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(facility.mapQuery)}`,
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
