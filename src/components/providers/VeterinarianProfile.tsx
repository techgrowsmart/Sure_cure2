"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BadgeCheck, Clock, MapPin, Navigation, PawPrint, Phone, ShieldCheck } from "lucide-react";
import { formatAddress } from "@/lib/address";
import { getCategoryLabel } from "@/data/medical-categories";
import { ProviderRecord } from "@/lib/providers/resolver";
import Rating from "@/components/shared/Rating";
import Button from "@/components/shared/Button";

export default function VeterinarianProfile({ provider }: { provider: ProviderRecord }) {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(formatAddress(provider.address))}`;
  const phone = provider.phone;

  return (
    <main className="min-h-screen bg-[#F8F7F3] px-4 py-6 md:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/patient/veterinary"
          className="inline-flex items-center gap-2 text-[12px] font-medium text-[#57544E] hover:text-[#173F38]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Veterinary
        </Link>

        <section className="mt-6 overflow-hidden rounded-[24px] border border-[#DDDCD7] bg-white shadow-[0_8px_30px_rgba(23,63,56,0.06)]">
          <div className="h-28 bg-[#173F38]" />
          <div className="px-6 pb-8 md:px-10">
            <div className="-mt-16 flex flex-col gap-6 md:flex-row md:items-end">
              <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-full border-[6px] border-white bg-[#DCE9E6] shadow-lg">
                {provider.image ? (
                  <Image src={provider.image} alt={provider.name} fill priority className="object-cover" sizes="144px" />
                ) : (
                  <span className="flex h-full w-full items-center justify-center text-[#173F38]">
                    <PawPrint className="h-12 w-12" />
                  </span>
                )}
              </div>
              <div className="pb-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-[32px] font-semibold tracking-[-0.04em] text-[#141716]">{provider.name}</h1>
                  {provider.verified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#DCE9E6] px-3 py-1 text-[11px] font-semibold text-[#173F38]">
                      <BadgeCheck className="h-4 w-4" /> Verified
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[14px] text-[#57544E]">
                  Veterinarian{provider.specialty ? ` · ${provider.specialty}` : ""}
                  {provider.clinic ? ` · ${provider.clinic}` : ""}
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-8 border-t border-[#EFEDE7] pt-8 lg:grid-cols-[minmax(0,1fr)_320px]">
              <div>
                {provider.animalTypeIds && provider.animalTypeIds.length > 0 && (
                  <>
                    <h2 className="text-[16px] font-semibold text-[#141716]">Animal Types Treated</h2>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {provider.animalTypeIds.map((id) => (
                        <span
                          key={id}
                          className="rounded-full border border-[#DDDCD7] bg-[#FAF9F6] px-3 py-1.5 text-[11px] font-medium text-[#57544E]"
                        >
                          {getCategoryLabel("veterinary.animal", id)}
                        </span>
                      ))}
                    </div>
                  </>
                )}

                {provider.specialties.length > 0 && (
                  <div className="mt-6">
                    <h2 className="text-[16px] font-semibold text-[#141716]">Specializations</h2>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {provider.specialties.map((s, i) => (
                        <span key={i} className="rounded bg-[#F8F7F3] px-2.5 py-1 text-[11px] font-medium text-[#68645C] border border-[#E9E4DA]">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {provider.services.length > 0 && (
                  <div className="mt-6">
                    <h2 className="text-[16px] font-semibold text-[#141716]">Services</h2>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {provider.services.map((s, i) => (
                        <span key={i} className="rounded bg-[#F8F7F3] px-2.5 py-1 text-[11px] font-medium text-[#68645C] border border-[#E9E4DA]">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {provider.rating !== undefined && provider.reviewCount !== undefined && (
                  <div className="mt-6 flex items-center gap-2">
                    <Rating rating={provider.rating} reviewCount={provider.reviewCount} size="md" />
                  </div>
                )}
              </div>

              <aside className="rounded-[16px] border border-[#DDDCD7] bg-[#FAF9F6] p-5">
                <h2 className="text-[16px] font-semibold text-[#141716]">Practice &amp; Contact</h2>
                <div className="mt-4 space-y-4 text-[12px] text-[#57544E]">
                  {provider.clinic && <p className="font-semibold text-[#141716]">{provider.clinic}</p>}
                  <p className="flex gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-[#173F38]" />
                    {formatAddress(provider.address)}
                  </p>
                  {provider.open24Hours && (
                    <p className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5" /> Open 24 hours
                    </p>
                  )}
                  {provider.emergencyAvailable && (
                    <p className="flex items-center gap-2 font-semibold text-[#C93635]">
                      <ShieldCheck className="h-3.5 w-3.5" /> Emergency Care
                    </p>
                  )}
                  {phone && (
                    <p className="flex gap-2">
                      <Phone className="h-4 w-4 text-[#173F38]" />
                      <a href={`tel:${phone}`} className="hover:text-[#173F38]">{phone}</a>
                    </p>
                  )}
                </div>
                <div className="mt-5 flex flex-col gap-2">
                  <Button variant="primary" href={directionsUrl} className="w-full">
                    <Navigation className="mr-1.5 h-4 w-4" /> Directions
                  </Button>
                  {phone && (
                    <Button variant="outline" href={`tel:${phone}`} className="w-full">
                      <Phone className="mr-1.5 h-4 w-4" /> Contact
                    </Button>
                  )}
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
