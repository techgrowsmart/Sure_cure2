"use client";

import Link from "next/link";
import { Bookmark, BookmarkCheck, Clock3, MapPin, Navigation, Phone, ShieldCheck } from "lucide-react";
import DiscoveryImage from "@/components/shared/DiscoveryImage";
import Rating from "@/components/shared/Rating";
import WhatsAppConnectButton from "@/components/patient/contact/WhatsAppConnectButton";
import { getCategoryLabel } from "@/data/medical-categories";
import { formatAddress } from "@/lib/address";
import { resolveDiscoveryImage } from "@/lib/media/discovery-images";
import { getPatientFacilityProfileRouteById } from "@/lib/routes/providers";
import { useSavedProviders } from "@/lib/use-saved-providers";
import { getBloodBankDirectionsUrl, getBloodBankTelephoneUrl, type BloodBankResult } from "@/services/patient/blood-banks";

export default function BloodBankMarketplaceCard({ result }: { result: BloodBankResult }) {
  const { bloodBank, distanceKm } = result;
  const { isSaved, toggleSaved } = useSavedProviders();
  const saved = isSaved("facility", bloodBank.id);
  const image = resolveDiscoveryImage({ id: bloodBank.id, entityType: "blood-bank", localImage: bloodBank.coverImage ?? bloodBank.image });
  const profileRoute = getPatientFacilityProfileRouteById(bloodBank.id, "blood-banks");
  const callHref = bloodBank.phone ? getBloodBankTelephoneUrl(bloodBank.phone) : undefined;
  const hasRating = typeof bloodBank.rating === "number" && (bloodBank.reviewCount ?? 0) > 0;

  return <article className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E9E4DA] bg-white shadow-[0_2px_14px_rgba(23,63,56,0.04)] transition-[border-color,box-shadow] hover:border-[#9DB8B2] hover:shadow-[0_7px_24px_rgba(23,63,56,0.08)]">
    <div className="relative h-[160px] overflow-hidden bg-[#E9E4DA]"><DiscoveryImage src={image.src} entityType="blood-bank" alt={bloodBank.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.02]" /><div className="absolute left-3 top-3 flex gap-2">{bloodBank.open24Hours && <span className="inline-flex items-center gap-1 rounded-full bg-[#173F38] px-2.5 py-1 text-[10px] font-semibold text-white"><Clock3 className="h-3 w-3" />Open 24/7</span>}</div><button type="button" onClick={() => toggleSaved("facility", bloodBank.id, bloodBank.name)} aria-label={`${saved ? "Remove" : "Save"} ${bloodBank.name}`} className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#57544E] shadow-sm hover:text-[#173F38]">{saved ? <BookmarkCheck className="h-[18px] w-[18px] fill-[#173F38] text-[#173F38]" /> : <Bookmark className="h-[18px] w-[18px]" />}</button></div>
    <div className="flex flex-1 flex-col p-4"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><h3 className="truncate text-[16px] font-semibold text-[#141716] group-hover:text-[#173F38]">{bloodBank.name}</h3><p className="mt-0.5 text-[12px] font-medium text-[#315D54]">{getCategoryLabel("blood-bank.type", bloodBank.typeId)}</p></div>{bloodBank.source?.lastVerifiedAt && <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#EAF2EF] px-2 py-0.5 text-[10px] font-semibold text-[#173F38]"><ShieldCheck className="h-3 w-3" />Verified</span>}</div>
      <p className="mt-2 flex items-start gap-1.5 text-[12px] text-[#68645C]"><MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#315D54]" /><span className="line-clamp-2">{formatAddress(bloodBank.address)}</span></p>
      <div className="mt-2 flex min-h-5 items-center gap-3 text-[11px] text-[#68645C]">{distanceKm !== undefined && <span>{distanceKm.toFixed(1)} km away</span>}{hasRating && <Rating rating={bloodBank.rating!} reviewCount={bloodBank.reviewCount!} size="sm" />}</div>
      <div className="mt-3 flex flex-wrap gap-1.5">{bloodBank.services.slice(0, 3).map(service => <span key={service} className="rounded-full border border-[#E5E1D8] bg-[#FAF9F6] px-2.5 py-1 text-[10px] font-medium text-[#57544E]">{getCategoryLabel("blood-bank.service", service)}</span>)}</div>
      <div className="mt-4 rounded-[10px] border border-[#F0DFDA] bg-[#FFF8F5] px-3 py-2.5"><span className="text-[10px] font-semibold uppercase tracking-[0.11em] text-[#8A5D58]">Blood availability</span><p className="mt-0.5 text-[12px] font-semibold text-[#7B3A36]">Call to confirm</p></div>
      <div className="mt-auto flex items-center gap-2 pt-4"><Link href={profileRoute} className="inline-flex h-9 flex-1 items-center justify-center rounded-[9px] bg-[#173F38] px-3 text-[12px] font-semibold text-white hover:bg-[#204B43]">View Centre</Link><a href={getBloodBankDirectionsUrl(bloodBank)} target="_blank" rel="noopener noreferrer" aria-label={`Directions to ${bloodBank.name}`} className="inline-flex h-9 items-center gap-1.5 rounded-[9px] border border-[#C8CAC5] px-2.5 text-[11px] font-semibold text-[#343735] hover:border-[#77958E]"><Navigation className="h-3.5 w-3.5" />Directions</a>{callHref && <a href={callHref} aria-label={`Call ${bloodBank.name}`} className="flex h-9 w-9 items-center justify-center rounded-[9px] border border-[#C8CAC5] text-[#315D54] hover:border-[#77958E]"><Phone className="h-4 w-4" /></a>}<WhatsAppConnectButton contact={bloodBank.whatsappContact} providerId={bloodBank.id} providerName={bloodBank.name} providerType="blood-bank" source="blood_bank_listing" variant="icon" /></div>
    </div>
  </article>;
}
