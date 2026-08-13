"use client";

import Image from "next/image";
import { BadgeCheck, Clock, Navigation, Phone } from "lucide-react";
import { VendorSpotlightView } from "@/lib/spotlight/selectors";
import { useSpotlightAnalytics } from "@/lib/spotlight/analytics";
import { getProviderById } from "@/lib/providers/resolver";
import { getPatientFacilityProfileRoute, getPatientPetBusinessRoute } from "@/lib/routes/providers";
import SpotlightBadge from "./SpotlightBadge";
import Button from "@/components/shared/Button";
import WhatsAppConnectButton from "@/components/patient/contact/WhatsAppConnectButton";
import { formatAddress } from "@/lib/address";
import { getBloodBankTelephoneUrl } from "@/services/patient/blood-banks";

export default function SpotlightVendorCard({
  vendor,
  hrefOverride,
  actionLabel = "View Profile",
}: {
  vendor: VendorSpotlightView;
  hrefOverride?: string;
  actionLabel?: string;
}) {
  const { onClick } = useSpotlightAnalytics(vendor.subscriptionId);
  const provider = getProviderById(vendor.vendorId);
  const profileRoute = hrefOverride ?? (provider ? (provider.entityType.startsWith("pet-") ? getPatientPetBusinessRoute(provider) : getPatientFacilityProfileRoute(provider, vendor.type)) : undefined);
  const directions = provider ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(provider.coordinates ? `${provider.coordinates.latitude},${provider.coordinates.longitude}` : formatAddress(provider.address))}` : undefined;
  const callHref = provider?.phone ? getBloodBankTelephoneUrl(provider.phone) : undefined;

  const subtitle = vendor.type
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <div
      className="group relative isolation isolate flex min-h-[320px] w-[340px] shrink-0 snap-start flex-col overflow-clip rounded-[18px] border border-[#E9E4DA] bg-white shadow-[0_2px_14px_rgba(23,63,56,0.04)] transition-[border-color,box-shadow,background-color] duration-150 ease-out hover:border-[#173F38] hover:shadow-[0_6px_22px_rgba(23,63,56,0.06)]"
      onClick={onClick}
      role="group"
      aria-roledescription="Spotlight vendor card"
    >
      <div className="relative h-[140px] w-full overflow-hidden bg-[#E9E4DA]">
        {vendor.image ? (
          <Image src={vendor.image} alt={vendor.name} fill className="object-cover" sizes="340px" />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-[#68645C] text-2xl font-bold">
            {vendor.name.charAt(0)}
          </span>
        )}
        <div className="absolute left-3 top-3">
          <SpotlightBadge />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-center gap-1.5">
          <h3 className="text-[15px] font-bold text-[#141716] truncate">{vendor.name}</h3>
          {vendor.verified && <BadgeCheck className="h-4 w-4 shrink-0 text-[#173F38]" />}
        </div>
        <p className="mb-2 text-[12px] font-medium text-[#57544E]">{subtitle}</p>
        <p className="mb-2 text-[12px] text-[#68645C] line-clamp-1">{formatAddress({ full: vendor.location })}</p>
        <div className="mb-2 flex flex-wrap gap-1">
          {vendor.specialties.slice(0, 3).map((s, i) => (
            <span key={i} className="rounded bg-[#F8F7F3] px-2 py-0.5 text-[10px] font-medium text-[#68645C] border border-[#E9E4DA]">
              {s}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-center gap-3 text-[11px] text-[#57544E]">
            {vendor.emergencyAvailable && <span className="font-semibold text-[#C93635]">Emergency</span>}
            {vendor.open24Hours && <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> 24/7</span>}
          </div>
          <div className="flex gap-2">
            {profileRoute && <Button variant="primary" size="sm" href={profileRoute}>{actionLabel}</Button>}
            {directions && <a href={directions} target="_blank" rel="noopener noreferrer" aria-label={`Directions to ${vendor.name}`} className="flex h-8 w-8 items-center justify-center rounded-[8px] border border-[#C8CAC5] text-[#315D54]"><Navigation className="h-3.5 w-3.5" /></a>}
            {callHref && <a href={callHref} aria-label={`Call ${vendor.name}`} className="flex h-8 w-8 items-center justify-center rounded-[8px] border border-[#C8CAC5] text-[#315D54]"><Phone className="h-3.5 w-3.5" /></a>}
            {provider && <WhatsAppConnectButton contact={provider.whatsappContact} providerId={provider.id} providerName={provider.name} providerType={provider.entityType} source={`${vendor.type}_spotlight`} variant="icon" />}
          </div>
        </div>
      </div>
    </div>
  );
}
