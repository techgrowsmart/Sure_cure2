"use client";

import Link from "next/link";
import { BadgeCheck, Clock, MapPin } from "lucide-react";
import { VeterinarianSpotlightView } from "@/lib/spotlight/selectors";
import { useSpotlightAnalytics } from "@/lib/spotlight/analytics";
import { getProviderById } from "@/lib/providers/resolver";
import { getPatientProviderProfileRoute } from "@/lib/routes/providers";
import { getCategoryLabel } from "@/data/medical-categories";
import SpotlightBadge from "@/components/spotlight/SpotlightBadge";
import Rating from "@/components/shared/Rating";
import DiscoveryImage from "@/components/shared/DiscoveryImage";
import { resolveProviderImage } from "@/lib/media/discovery-images";

export default function VetSpotlightCard({ vet }: { vet: VeterinarianSpotlightView }) {
  const { onViewProfile } = useSpotlightAnalytics(vet.subscriptionId);
  const provider = getProviderById(vet.vetId);
  const profileRoute = provider ? getPatientProviderProfileRoute(provider, "veterinary") : "#";

  const primarySpecialty = vet.specialty ? getCategoryLabel("veterinary.specialty", vet.specialty) : "Veterinarian";
  const image = resolveProviderImage({ id: vet.vetId, entityType: "veterinarian", localImage: vet.image || provider?.image });

  return (
    <div
      className="group relative isolation isolate flex min-h-[340px] w-[300px] shrink-0 snap-start flex-col overflow-clip rounded-[18px] border border-[#E9E4DA] bg-white shadow-[0_2px_14px_rgba(23,63,56,0.04)] transition-[border-color,box-shadow,background-color] duration-150 ease-out hover:border-[#173F38] hover:shadow-[0_6px_22px_rgba(23,63,56,0.06)]"
      role="group"
      aria-roledescription="Spotlight veterinarian card"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-[#DCE9E6]" />
      <div className="relative h-[145px] w-full overflow-hidden bg-[#F5F2EC]">
        <DiscoveryImage src={image.src} entityType="veterinarian" alt={vet.name} fill className="object-cover object-[center_24%]" sizes="300px" />
        <div className="absolute left-3 top-3">
          <SpotlightBadge />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-center gap-1.5">
          <h3 className="text-[15px] font-bold text-[#141716] truncate">{vet.name}</h3>
          {vet.verified && <BadgeCheck className="h-4 w-4 shrink-0 text-[#173F38]" />}
        </div>
        <p className="mb-0.5 text-[13px] font-medium text-[#57544E]">{primarySpecialty}</p>
        {vet.clinic && <p className="mb-2 text-[12px] text-[#68645C]">{vet.clinic}</p>}
        <p className="mb-2 flex items-center gap-1 text-[12px] text-[#68645C]">
          <MapPin className="h-3 w-3 shrink-0" />
          <span className="truncate">{vet.address.area}, {vet.address.city}</span>
        </p>
        <div className="mb-2 flex flex-wrap gap-1">
          {vet.animalTypes.slice(0, 3).map((id) => (
            <span key={id} className="rounded bg-[#F8F7F3] px-2 py-0.5 text-[10px] font-medium text-[#68645C] border border-[#E9E4DA]">
              {getCategoryLabel("veterinary.animal", id)}
            </span>
          ))}
        </div>
        {vet.rating !== undefined && vet.reviewCount !== undefined && (
          <div className="mb-2 flex items-center gap-2">
            <Rating rating={vet.rating} reviewCount={vet.reviewCount} size="sm" />
          </div>
        )}
        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-center gap-3 text-[11px] text-[#57544E]">
            {vet.emergencyAvailable && <span className="font-semibold text-[#C93635]">Emergency</span>}
            {vet.open24Hours && <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> 24/7</span>}
          </div>
          <div className="flex gap-2">
            <Link
              href={profileRoute}
              onClick={(e) => { e.stopPropagation(); onViewProfile(); }}
              className="inline-flex h-8 items-center rounded-[9px] bg-[#173F38] px-3 text-[12px] font-semibold text-white hover:bg-[#204B43]"
            >
              View Profile
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
