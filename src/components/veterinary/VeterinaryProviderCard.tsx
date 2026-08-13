"use client";

import { BadgeCheck, Clock, MapPin, Navigation, Phone, ShieldCheck } from "lucide-react";
import { VeterinaryProvider } from "@/types";
import { getPatientProviderProfileRoute } from "@/lib/routes/providers";
import WhatsAppConnectButton from "@/components/patient/contact/WhatsAppConnectButton";
import { formatAddress } from "@/lib/address";
import { getCategoryLabel } from "@/data/medical-categories";
import Button from "@/components/shared/Button";
import Rating from "@/components/shared/Rating";
import GooglePhotoCredit from "@/components/shared/GooglePhotoCredit";
import type { GooglePlaceEnrichment } from "@/lib/google-places/types";
import DiscoveryImage from "@/components/shared/DiscoveryImage";
import { resolveDiscoveryImage, resolveVetProviderImage } from "@/lib/media/discovery-images";

export default function VeterinaryProviderCard({ vet, googlePlace }: { vet: VeterinaryProvider; googlePlace?: GooglePlaceEnrichment }) {
  const profileRoute = getPatientProviderProfileRoute(vet, "veterinary");
  const phone = googlePlace?.phone ?? vet.phone;
  const directionsUrl = googlePlace?.googleMapsUri ?? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(formatAddress(vet.address))}`;
  const mediaType = vet.name.toLowerCase().includes("clinic") || vet.id === "sil-vet-003" ? "veterinary-clinic" : "veterinarian";
  const image = mediaType === "veterinarian"
    ? resolveVetProviderImage({ id: vet.id, entityType: mediaType, localImage: vet.imageOrigin === "illustrative-fallback" ? undefined : vet.image, googlePlacesPhoto: googlePlace?.photoUrl })
    : resolveDiscoveryImage({ id: vet.id, entityType: mediaType, localImage: vet.image, googlePlacesPhoto: googlePlace?.photoUrl });

  const mainSpecialty = vet.specializationIds[0]
    ? getCategoryLabel("veterinary.specialty", vet.specializationIds[0])
    : "Veterinarian";

  return (
    <div className="group flex h-full flex-col overflow-clip rounded-[18px] border border-[#E9E4DA] bg-white shadow-[0_2px_14px_rgba(23,63,56,0.04)] transition-[border-color,box-shadow,background-color] duration-150 ease-out hover:border-[#173F38] hover:shadow-[0_6px_22px_rgba(23,63,56,0.06)]">
      <div className="relative h-[140px] w-full overflow-hidden bg-[#F5F2EC]">
        <DiscoveryImage src={image.src} entityType={mediaType} alt={googlePlace?.name ?? vet.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
        <GooglePhotoCredit attributions={googlePlace?.photoAttributions ?? []} />
        {vet.emergencyAvailable && (
          <div className="absolute right-3 top-3">
            <span className="inline-flex items-center gap-1 rounded bg-[#C93635] px-2 py-1 text-[10px] font-semibold text-white uppercase tracking-wider">
              <ShieldCheck className="h-3 w-3" /> Emergency
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-center gap-1.5">
          <h3 className="text-[15px] font-bold text-[#141716] truncate">{googlePlace?.name ?? vet.name}</h3>
          {vet.verified && <BadgeCheck className="h-4 w-4 shrink-0 text-[#173F38]" />}
        </div>
        <p className="mb-0.5 text-[13px] font-medium text-[#57544E]">{mainSpecialty}</p>
        {vet.clinicName && <p className="mb-2 text-[12px] text-[#68645C]">{vet.clinicName}</p>}
        <p className="mb-2 flex items-start gap-1 text-[12px] text-[#68645C]">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span className="line-clamp-1">{googlePlace?.formattedAddress ?? formatAddress(vet.address)}</span>
        </p>
        <div className="mb-2 flex flex-wrap gap-1">
          {vet.animalTypeIds.slice(0, 3).map((id) => (
            <span key={id} className="rounded bg-[#F8F7F3] px-2 py-0.5 text-[10px] font-medium text-[#68645C] border border-[#E9E4DA]">
              {getCategoryLabel("veterinary.animal", id)}
            </span>
          ))}
          {vet.specializationIds.slice(0, 2).map((id) => (
            <span key={id} className="rounded bg-[#F8F7F3] px-2 py-0.5 text-[10px] font-medium text-[#68645C] border border-[#E9E4DA]">
              {getCategoryLabel("veterinary.specialty", id)}
            </span>
          ))}
        </div>
        <div className="mb-3 flex items-center gap-3 text-[11px] text-[#57544E]">
          {vet.open24Hours && <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> 24/7</span>}
          {(googlePlace?.rating ?? vet.rating) !== undefined && (googlePlace?.reviewCount ?? vet.reviewCount) !== undefined && (
            <Rating rating={(googlePlace?.rating ?? vet.rating)!} reviewCount={(googlePlace?.reviewCount ?? vet.reviewCount)!} size="sm" />
          )}
          {googlePlace && <a href={googlePlace.googleMapsUri} target="_blank" rel="noreferrer" className="ml-auto font-medium text-[#173F38] hover:underline">Google Maps</a>}
        </div>
        <div className="mt-auto grid grid-cols-4 gap-2 pt-3 border-t border-[#EFEDE7]">
          <Button variant="primary" size="sm" href={profileRoute} className="col-span-1">
            View Profile
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="col-span-1"
            onClick={() => window.open(directionsUrl, "_blank", "noopener,noreferrer")}
          >
            <Navigation className="mr-1 h-3 w-3" /> Directions
          </Button>
          {phone ? (
            <Button variant="outline" size="sm" href={`tel:${phone}`} className="col-span-1">
              <Phone className="mr-1 h-3 w-3" /> Call
            </Button>
          ) : (
            <Button variant="outline" size="sm" className="col-span-1" disabled>
              <Phone className="mr-1 h-3 w-3" /> Contact
            </Button>
          )}
          <WhatsAppConnectButton contact={vet.whatsappContact} providerId={vet.id} providerName={vet.name} providerType="veterinarian" source="vet_listing" variant="icon" />
        </div>
      </div>
    </div>
  );
}
