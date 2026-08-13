"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { BadgeCheck, MapPin, Building2, Briefcase, Globe2, Mail, Phone, MapPinned } from "lucide-react";
import type { ProviderRecord } from "@/lib/providers/resolver";
import SmartBackButton from "@/components/shared/SmartBackButton";
import Avatar from "@/components/shared/Avatar";
import WhatsAppConnectButton from "@/components/patient/contact/WhatsAppConnectButton";

export default function MedicalRepPublicProfile({
  provider,
  from,
  thoughtsSection,
}: {
  provider: ProviderRecord;
  from?: string;
  thoughtsSection?: ReactNode;
}) {
  const directionsUrl =
    provider.address?.full || provider.address?.city
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          provider.address?.full || `${provider.address?.city}, ${provider.address?.state}`
        )}`
      : null;

  const showWhatsApp = !!(
    provider.whatsappContact?.whatsappNumber ||
    provider.whatsappContact?.verifiedBusinessNumber ||
    provider.whatsappContact?.verifiedProviderNumber
  ) && provider.whatsappContact?.patientContactEnabled !== false;

  return (
    <main className="min-h-screen bg-[#F8F7F3] px-4 py-6 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SmartBackButton label={from || "Back"} fallbackHref="/medical-representative/dashboard" className="mb-4" />

        <section className="overflow-hidden rounded-[24px] border border-[#DDDCD7] bg-white shadow-[0_8px_30px_rgba(23,63,56,0.06)]">
          <div className="relative h-40 md:h-56">
            {provider.coverImage ? (
              <Image
                src={provider.coverImage}
                alt={`${provider.name} cover`}
                fill
                priority
                className="object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-[#173F38] to-[#2D6A62]" />
            )}
          </div>

          <div className="px-5 pb-8 md:px-10">
            <div className="-mt-16 flex flex-col gap-5 md:-mt-20 md:flex-row md:items-end">
              <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-[6px] border-white bg-[#DCE9E6] shadow-lg md:h-40 md:w-40">
                <Avatar src={provider.image} name={provider.name} size="xl" className="h-full w-full text-[32px]" />
              </div>
              <div className="pb-1 md:pb-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-[28px] font-semibold tracking-[-0.03em] text-[#141716] md:text-[36px]">
                    {provider.name}
                  </h1>
                  {provider.verified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#DCE9E6] px-3 py-1 text-[11px] font-semibold text-[#173F38]">
                      <BadgeCheck className="h-4 w-4" /> Verified
                    </span>
                  )}
                </div>
                {provider.professionalTitle && (
                  <p className="mt-1 text-[14px] text-[#57544E]">{provider.professionalTitle}</p>
                )}
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-[#68645C]">
                  {provider.company && (
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5 text-[#173F38]" />
                      {provider.company}
                    </span>
                  )}
                  {provider.territory && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPinned className="h-3.5 w-3.5 text-[#173F38]" />
                      {provider.territory}
                    </span>
                  )}
                  {provider.experienceYears ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5 text-[#173F38]" />
                      {provider.experienceYears} years experience
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {showWhatsApp && (
                <WhatsAppConnectButton
                  contact={provider.whatsappContact}
                  providerId={provider.id}
                  providerName={provider.name}
                  providerType="medical-representative"
                  source="medrep_public_profile"
                  variant="large"
                />
              )}
              {directionsUrl && (
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-[12px] border border-[#DDDCD7] bg-white px-5 text-[13px] font-semibold text-[#141716] transition hover:bg-[#F8F7F3]"
                >
                  <MapPin className="h-5 w-5 text-[#173F38]" />
                  Directions
                </a>
              )}
            </div>

            <div className="mt-8 grid gap-8 border-t border-[#EFEDE7] pt-8 lg:grid-cols-[minmax(0,1fr)_320px]">
              <div className="space-y-8">
                {provider.bio && (
                  <div>
                    <h2 className="text-[18px] font-semibold text-[#141716]">About</h2>
                    <div className="mt-3 space-y-3">
                      {provider.bio.map((paragraph) => (
                        <p key={paragraph.slice(0, 40)} className="text-[14px] leading-7 text-[#57544E]">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                {provider.therapyAreas && provider.therapyAreas.length > 0 && (
                  <div>
                    <h2 className="text-[18px] font-semibold text-[#141716]">Therapy Areas</h2>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {provider.therapyAreas.map((area) => (
                        <span key={area} className="rounded-full border border-[#DDDCD7] bg-[#FAF9F6] px-3 py-2 text-[12px] font-medium text-[#141716]">
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {provider.services && provider.services.length > 0 && (
                  <div>
                    <h2 className="text-[18px] font-semibold text-[#141716]">Product Specialties</h2>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {provider.services.map((product) => (
                        <span key={product} className="rounded-full border border-[#DDDCD7] bg-[#FAF9F6] px-3 py-2 text-[12px] font-medium text-[#141716]">
                          {product}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {provider.languages && provider.languages.length > 0 && (
                  <div>
                    <h2 className="text-[18px] font-semibold text-[#141716]">Languages</h2>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {provider.languages.map((language) => (
                        <span key={language} className="inline-flex items-center gap-1.5 rounded-full bg-[#DCE9E6] px-3 py-1.5 text-[12px] font-medium text-[#173F38]">
                          <Globe2 className="h-3.5 w-3.5" />
                          {language}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {thoughtsSection}
              </div>

              <aside className="space-y-5">
                <div className="rounded-[16px] border border-[#DDDCD7] bg-[#FAF9F6] p-5">
                  <h3 className="text-[15px] font-semibold text-[#141716]">Business Contact</h3>
                  <div className="mt-4 space-y-3 text-[13px] text-[#57544E]">
                    {provider.businessEmail && (
                      <p className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-[#173F38]" />
                        {provider.businessEmail}
                      </p>
                    )}
                    {provider.businessPhone && (
                      <p className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-[#173F38]" />
                        {provider.businessPhone}
                      </p>
                    )}
                    {provider.territory && (
                      <p className="flex items-center gap-2">
                        <MapPinned className="h-4 w-4 text-[#173F38]" />
                        {provider.territory}
                      </p>
                    )}
                    {provider.company && (
                      <p className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-[#173F38]" />
                        {provider.company}
                      </p>
                    )}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
