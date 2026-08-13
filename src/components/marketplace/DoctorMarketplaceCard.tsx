"use client";

import Image from "next/image";
import Link from "next/link";
import { Bookmark, BookmarkCheck, Clock, Home, Languages, MapPin, Stethoscope, User, Video } from "lucide-react";
import type { DemoDoctor } from "@/data/demo/doctors";
import { useSavedProviders } from "@/lib/use-saved-providers";
import { usePatientLocation } from "@/lib/patient/use-patient-location";
import { distanceInKm } from "@/lib/geo";
import { getPatientProviderProfileRouteById } from "@/lib/routes/providers";
import Button from "@/components/shared/Button";
import Rating from "@/components/shared/Rating";
import WhatsAppConnectButton from "@/components/patient/contact/WhatsAppConnectButton";

const CURRENCY = "₹";

function modeIcon(mode: string) {
  if (mode.toLowerCase().includes("video")) return <Video className="h-3 w-3" />;
  if (mode.toLowerCase().includes("home")) return <Home className="h-3 w-3" />;
  return <MapPin className="h-3 w-3" />;
}

export default function DoctorMarketplaceCard({
  doctor,
  onBook,
}: {
  doctor: DemoDoctor;
  onBook?: (id: string) => void;
}) {
  const { isSaved, toggleSaved } = useSavedProviders();
  const saved = isSaved("doctor", doctor.id);
  const profileRoute = getPatientProviderProfileRouteById(doctor.id, "doctors");
  const { location } = usePatientLocation();
  const calculatedDistance = doctor.latitude && doctor.longitude
    ? distanceInKm(location, { latitude: doctor.latitude, longitude: doctor.longitude })
    : undefined;

  const hasRating = (doctor.rating ?? 0) > 0 && (doctor.reviewCount ?? 0) > 0;

  return (
    <div className="group flex h-full flex-col overflow-clip rounded-[18px] border border-[#E9E4DA] bg-white shadow-[0_2px_14px_rgba(23,63,56,0.04)] transition-[border-color,box-shadow,background-color] duration-150 ease-out hover:border-[#173F38] hover:shadow-[0_6px_22px_rgba(23,63,56,0.06)]">
      <div className="relative flex items-center gap-4 p-4">
        <div className="relative h-[120px] w-[96px] shrink-0 overflow-hidden rounded-[14px] bg-[#DCE9E6]">
          {doctor.image ? (
            <Image
              src={doctor.image}
              alt={doctor.name}
              fill
              className="object-cover"
              sizes="96px"
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-[#173F38]">
              <User className="h-10 w-10" />
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="truncate text-[16px] font-semibold text-[#141716] transition-colors group-hover:text-[#173F38]">
              {doctor.name}
            </h3>
            <button
              type="button"
              onClick={() => toggleSaved("doctor", doctor.id, doctor.name)}
              aria-label={`${saved ? "Remove" : "Save"} ${doctor.name}`}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#68645C] hover:bg-[#F8F7F3]"
            >
              {saved ? <BookmarkCheck className="h-[18px] w-[18px] fill-[#173F38] text-[#173F38]" /> : <Bookmark className="h-[18px] w-[18px]" />}
            </button>
          </div>
          <p className="text-[13px] font-medium text-[#173F38]">{doctor.specialty}</p>
          <p className="truncate text-[12px] text-[#68645C]">{doctor.facility}</p>
          {hasRating && (
            <div className="mt-1.5">
              <Rating rating={doctor.rating} reviewCount={doctor.reviewCount} size="sm" />
            </div>
          )}
          {doctor.verified && (
            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#DCE9E6] px-2 py-0.5 text-[10px] font-semibold text-[#173F38]">
              <Stethoscope className="h-3 w-3" /> Verified
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4">
        <div className="mb-3 space-y-2">
          {doctor.experienceYears !== undefined && doctor.experienceYears > 0 && (
            <p className="text-[12px] text-[#57544E]">
              <span className="font-semibold text-[#141716]">{doctor.experienceYears} yrs</span> experience
            </p>
          )}
          <p className="flex items-center gap-1.5 text-[12px] text-[#57544E]">
            <MapPin className="h-3.5 w-3.5" /> {doctor.location ?? "Siliguri"}
            {calculatedDistance !== undefined && (
              <span className="text-[#173F38]"> · {calculatedDistance < 1 ? `${Math.round(calculatedDistance * 1000)} m` : `${calculatedDistance.toFixed(1)} km`}</span>
            )}
          </p>
          {doctor.languages && doctor.languages.length > 0 && (
            <p className="flex items-center gap-1.5 text-[12px] text-[#57544E]">
              <Languages className="h-3.5 w-3.5" /> {doctor.languages.join(" · ")}
            </p>
          )}
          {doctor.nextAvailableSlot && (
            <p className="flex items-center gap-1.5 text-[12px] font-medium text-[#173F38]">
              <Clock className="h-3.5 w-3.5" /> {doctor.nextAvailableSlot}
            </p>
          )}
        </div>

        {doctor.consultationModes && doctor.consultationModes.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-1.5">
            {doctor.consultationModes.slice(0, 3).map((mode) => (
              <span
                key={mode}
                className="inline-flex items-center gap-1 rounded-full border border-[#DDDCD7] bg-[#FAF9F6] px-2 py-0.5 text-[10px] font-medium text-[#57544E]"
              >
                {modeIcon(mode)} {mode}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          {doctor.consultationFee ? (
            <span className="text-[14px] font-semibold text-[#141716]">
              {CURRENCY}{doctor.consultationFee} <span className="text-[11px] font-normal text-[#68645C]">/ consult</span>
            </span>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-2">
            <WhatsAppConnectButton contact={doctor.whatsappContact} providerId={doctor.id} providerName={doctor.name} providerType="doctor" source="doctor_listing" variant="icon" />
            <Link
              href={profileRoute}
              className="inline-flex h-9 items-center rounded-[9px] border border-[#C8CAC5] bg-white px-3 text-[12px] font-semibold text-[#141716] hover:border-[#173F38] hover:text-[#173F38]"
            >
              View Profile
            </Link>
            <Button
              variant="primary"
              size="sm"
              onClick={() => onBook?.(doctor.id)}
            >
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
