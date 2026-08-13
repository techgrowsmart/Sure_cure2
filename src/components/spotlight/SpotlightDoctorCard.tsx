"use client";

import Link from "next/link";
import Image from "next/image";
import { BadgeCheck, MapPin } from "lucide-react";
import { DoctorSpotlightView } from "@/lib/spotlight/selectors";
import { useSpotlightAnalytics } from "@/lib/spotlight/analytics";
import { getProviderById } from "@/lib/providers/resolver";
import { getPatientProviderProfileRoute } from "@/lib/routes/providers";
import SpotlightBadge from "./SpotlightBadge";
import Button from "@/components/shared/Button";
import Rating from "@/components/shared/Rating";
import WhatsAppConnectButton from "@/components/patient/contact/WhatsAppConnectButton";

export default function SpotlightDoctorCard({
  doctor,
  onBookAction,
}: {
  doctor: DoctorSpotlightView;
  onBookAction?: (doctorId: string) => void;
}) {
  const { onClick, onViewProfile, onBook } = useSpotlightAnalytics(doctor.subscriptionId);
  const provider = getProviderById(doctor.doctorId);
  const profileRoute = provider ? getPatientProviderProfileRoute(provider, "doctors") : undefined;
  return (
    <div
      className="group relative isolation isolate flex min-h-[340px] w-[300px] shrink-0 snap-start flex-col overflow-clip rounded-[18px] border border-[#E9E4DA] bg-white shadow-[0_2px_14px_rgba(23,63,56,0.04)] transition-[border-color,box-shadow,background-color] duration-150 ease-out hover:border-[#173F38] hover:shadow-[0_6px_22px_rgba(23,63,56,0.06)]"
      onClick={onClick}
      role="group"
      aria-roledescription="Spotlight doctor card"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-[#F5F2EC]" />
      <div className="flex items-start justify-between p-4 pb-2">
        <SpotlightBadge />
      </div>
      <div className="flex flex-1 flex-col px-5 pt-2">
        <div className="relative mb-4 h-24 w-24 self-start overflow-hidden rounded-full border-2 border-[#E9E4DA] bg-[#F7F6F1]">
          {doctor.image ? (
            <Image src={doctor.image} alt={doctor.name} fill className="object-cover" sizes="96px" />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-[#173F38] text-2xl font-bold">
              {doctor.name.charAt(0)}
            </span>
          )}
        </div>
        <div className="mb-1 flex items-center gap-1.5">
          <h3 className="text-[15px] font-bold text-[#141716] truncate">{doctor.name}</h3>
          {doctor.verified && <BadgeCheck className="h-4 w-4 shrink-0 text-[#173F38]" />}
        </div>
        <p className="mb-0.5 text-[13px] font-medium text-[#57544E]">{doctor.specialty}</p>
        <p className="mb-3 flex items-center gap-1 text-[12px] text-[#68645C]">
          <MapPin className="h-3 w-3 shrink-0" /> <span className="truncate">{doctor.facility}</span>
        </p>
        <div className="mb-3 flex items-center gap-2">
          <Rating rating={doctor.rating} reviewCount={doctor.reviewCount} size="sm" />
        </div>
        <div className="mt-auto space-y-2 pb-5">
          {doctor.nextAvailableSlot && (
            <p className="text-[12px] text-[#57544E]">
              <span className="font-semibold text-[#141716]">Next:</span> {doctor.nextAvailableSlot}
            </p>
          )}
          <div className="flex items-center justify-between pt-2">
            {doctor.consultationFee ? (
              <span className="text-[15px] font-bold text-[#173F38]">₹{doctor.consultationFee}</span>
            ) : (
              <span />
            )}
            <div className="flex gap-2">
              {provider && <WhatsAppConnectButton contact={provider.whatsappContact} providerId={provider.id} providerName={provider.name} providerType="doctor" source="doctor_spotlight" variant="icon" />}
              {profileRoute && <Link
                href={profileRoute}
                onClick={(e) => { e.stopPropagation(); onViewProfile(); }}
                className="text-[12px] font-semibold text-[#68645C] hover:text-[#173F38]"
              >
                View Profile
              </Link>}
              {onBookAction && <Button
                variant="primary"
                size="sm"
                onClick={(e) => { e.stopPropagation(); onBook(); onBookAction?.(doctor.doctorId); }}
              >
                Book Now
              </Button>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
