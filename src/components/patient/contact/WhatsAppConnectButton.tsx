"use client";

import WhatsAppIcon from "@/components/shared/WhatsAppIcon";
import { buildWhatsAppUrl, getWhatsAppMessage, isResolvedWhatsAppVerified, resolveWhatsAppNumber } from "@/lib/contact/whatsapp";
import type { WhatsAppContact } from "@/types/contact";
import { cn } from "@/lib/utils";

export type WhatsAppButtonVariant = "compact" | "default" | "large" | "icon";

export default function WhatsAppConnectButton({ contact, providerId, providerName, providerType, serviceName, source, listingId, variant = "default", className }: { contact?: WhatsAppContact; providerId: string; providerName: string; providerType: string; serviceName?: string; source: string; listingId?: string; variant?: WhatsAppButtonVariant; className?: string }) {
  const phone = resolveWhatsAppNumber(contact);
  const url = buildWhatsAppUrl({ phone: phone ?? undefined, message: getWhatsAppMessage({ providerType, providerName, serviceName }) });
  if (!url) return null;
  const iconOnly = variant === "icon" || variant === "compact";
  const verified = isResolvedWhatsAppVerified(contact);
  const click = () => window.dispatchEvent(new CustomEvent("surecure:analytics", { detail: { event: "patient_whatsapp_connect_clicked", providerId, providerType, source, listingId } }));
  return <a href={url} target="_blank" rel="noopener noreferrer" onClick={click} aria-label="Connect on WhatsApp" title={iconOnly ? "Connect on WhatsApp" : undefined} className={cn("inline-flex shrink-0 items-center justify-center border border-[#1FAF61]/35 bg-white font-semibold text-[#176B43] transition hover:border-[#1FAF61] hover:bg-[#F0FBF5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/35", iconOnly ? "h-9 w-9 rounded-[9px]" : variant === "large" ? "h-12 gap-2.5 rounded-[12px] px-5 text-[13px]" : "h-11 gap-2 rounded-[11px] px-4 text-[12px]", className)}>
    <WhatsAppIcon className={cn("text-[#25D366]", variant === "large" ? "h-5 w-5" : "h-4 w-4")} />
    {!iconOnly && <span>Connect on WhatsApp</span>}
    {!iconOnly && verified && <span className="sr-only">Verified WhatsApp</span>}
  </a>;
}
