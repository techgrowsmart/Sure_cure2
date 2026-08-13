"use client";

import Image from "next/image";
import { BadgeCheck, Clock, MapPin, PawPrint } from "lucide-react";
import type { VeterinarianSpotlightView } from "@/lib/spotlight/selectors";
import { useSpotlightAnalytics } from "@/lib/spotlight/analytics";
import SpotlightBadge from "./SpotlightBadge";
import Button from "@/components/shared/Button";
import WhatsAppConnectButton from "@/components/patient/contact/WhatsAppConnectButton";
import { getProviderById } from "@/lib/providers/resolver";
import { getPatientProviderProfileRoute } from "@/lib/routes/providers";

export default function SpotlightVeterinarianCard({ vet }: { vet: VeterinarianSpotlightView }) {
  const { onClick } = useSpotlightAnalytics(vet.subscriptionId);
  const provider = getProviderById(vet.vetId);
  const profileRoute = provider ? getPatientProviderProfileRoute(provider, "veterinary") : `/patient/veterinary/${vet.vetId}`;

  return (
    <div
      className="group relative isolate flex min-h-[320px] w-[340px] shrink-0 snap-start flex-col overflow-clip rounded-[18px] border border-[#E9E4DA] bg-white shadow-[0_2px_14px_rgba(23,63,56,0.04)] transition-[border-color,box-shadow,background-color] duration-150 ease-out hover:border-[#173F38] hover:shadow-[0_6px_22px_rgba(23,63,56,0.06)]"
      onClick={onClick}
      role="group"
      aria-roledescription="Spotlight veterinarian card"
    >
      <div className="relative h-[140px] w-full overflow-hidden bg-[#E9E4DA]">
        {vet.image ? (
          <Image src={vet.image} alt={vet.name} fill className="object-cover" sizes="340px" />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-[#68645C] text-2xl font-bold">
            <PawPrint className="h-10 w-10" />
          </span>
        )}
        <div className="absolute left-3 top-3">
          <SpotlightBadge />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-center gap-1.5">
          <h3 className="text-[15px] font-bold text-[#141716] truncate">{vet.name}</h3>
          {vet.verified && <BadgeCheck className="h-4 w-4 shrink-0 text-[#173F38]" />}
        </div>
        <p className="mb-1 text-[12px] font-medium text-[#57544E]">{vet.specialty}</p>
        <p className="mb-2 text-[12px] text-[#68645C] line-clamp-1 flex items-center gap-1">
          <MapPin className="h-3 w-3" /> {vet.address.city}, {vet.address.area}
        </p>
        <p className="mb-2 text-[12px] text-[#68645C] line-clamp-1">{vet.clinic}</p>
        <div className="mb-2 flex flex-wrap gap-1">
          {vet.services.slice(0, 2).map((s, i) => (
            <span key={i} className="rounded bg-[#F8F7F3] px-2 py-0.5 text-[10px] font-medium text-[#68645C] border border-[#E9E4DA]">
              {s}
            </span>
          ))}
          {vet.services.length > 2 && (
            <span className="rounded bg-[#F8F7F3] px-2 py-0.5 text-[10px] font-medium text-[#68645C] border border-[#E9E4DA]">
              +{vet.services.length - 2}
            </span>
          )}
        </div>
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-center gap-3 text-[11px] text-[#57544E]">
            {vet.emergencyAvailable && <span className="font-semibold text-[#C93635]">Emergency</span>}
            {vet.open24Hours && <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> 24/7</span>}
          </div>
          <div className="flex gap-2">
            {provider && <WhatsAppConnectButton contact={provider.whatsappContact} providerId={provider.id} providerName={provider.name} providerType="veterinarian" source="vet_spotlight" variant="icon" />}
            <Button
              variant="primary"
              size="sm"
              href={profileRoute}
            >
              View Profile
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
