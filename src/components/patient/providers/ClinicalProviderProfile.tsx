import Link from "next/link";
import { ArrowLeft, BadgeCheck, Clock, MapPin, Navigation, Phone, ShieldCheck } from "lucide-react";
import { demoData } from "@/data/demo";
import { formatAddress } from "@/lib/address";
import { getCategoryLabel } from "@/data/medical-categories";
import { veterinaryAnimalTypes } from "@/data/medical-categories/veterinary";
import { ProviderRecord } from "@/lib/providers/resolver";
import Rating from "@/components/shared/Rating";
import Button from "@/components/shared/Button";
import VeterinaryProviderCard from "@/components/veterinary/VeterinaryProviderCard";
import DiscoveryImage from "@/components/shared/DiscoveryImage";
import { resolveProviderImage } from "@/lib/media/discovery-images";

function getBack(from: string | undefined) {
  switch (from) {
    case "veterinary":
      return { href: "/patient/veterinary", label: "Back to Veterinary" };
    case "doctors":
      return { href: "/patient/doctors", label: "Back to Doctors" };
    case "saved-providers":
      return { href: "/patient/saved-providers", label: "Back to Saved Providers" };
    case "nearby":
      return { href: "/patient/nearby", label: "Back to Explore Nearby" };
    default:
      return { href: "/patient/dashboard", label: "Back to Home" };
  }
}

function animalDisplay(id: string) {
  const found = veterinaryAnimalTypes.find((a) => a.id === id);
  return found?.description || getCategoryLabel("veterinary.animal", id);
}

function typeLabel(entityType: string) {
  return entityType === "veterinarian" ? "Veterinarian" : "Doctor";
}

export default function ClinicalProviderProfile({
  provider,
  from,
}: {
  provider: ProviderRecord;
  from?: string;
}) {
  const back = getBack(from);
  const isVet = provider.entityType === "veterinarian";
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(formatAddress(provider.address))}`;
  const phone = provider.phone;
  const image = resolveProviderImage({ id: provider.id, entityType: isVet ? "veterinarian" : "doctor", localImage: provider.image });

  const bio =
    provider.bio?.[0] ??
    (isVet
      ? `Veterinary provider serving the ${provider.address.area || provider.address.city} area of Siliguri.`
      : undefined);

  const related = isVet
    ? demoData.veterinary.filter((v) => v.id !== provider.id).slice(0, 3)
    : [];

  return (
    <div className="w-full p-5 sm:p-6">
      <Link
        href={back.href}
        className="inline-flex items-center gap-2 text-[12px] font-medium text-[#57544E] hover:text-[#173F38]"
      >
        <ArrowLeft className="h-4 w-4" /> {back.label}
      </Link>

      <section className="mt-5 w-full overflow-hidden rounded-[20px] border border-[#DDDCD7] bg-white shadow-[0_4px_20px_rgba(23,63,56,0.05)]">
        <div className="h-1.5 bg-[#DCE9E6]" />
        <div className="p-5 sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="relative h-[110px] w-[110px] shrink-0 overflow-hidden rounded-[18px] border-[4px] border-[#F8F7F3] bg-[#DCE9E6] shadow-sm">
                <DiscoveryImage src={image.src} entityType={isVet ? "veterinarian" : "doctor"} alt={provider.name} fill className="object-cover" sizes="110px" priority />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-[24px] font-semibold tracking-[-0.03em] text-[#141716]">
                    {provider.name}
                  </h1>
                  {provider.verified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#DCE9E6] px-2.5 py-1 text-[10px] font-semibold text-[#173F38]">
                      <BadgeCheck className="h-3.5 w-3.5" /> Verified
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[13px] text-[#57544E]">
                  {typeLabel(provider.entityType)}
                  {provider.specialty ? ` · ${provider.specialty}` : ""}
                  {provider.clinic ? ` · ${provider.clinic}` : ""}
                </p>
                <p className="mt-1.5 flex items-center gap-1 text-[12px] text-[#68645C]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span className="truncate">{formatAddress(provider.address)}</span>
                </p>
                {provider.rating !== undefined && provider.reviewCount !== undefined && (
                  <div className="mt-2">
                    <Rating rating={provider.rating} reviewCount={provider.reviewCount} size="sm" />
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {phone && (
                <Button variant="primary" size="sm" href={`tel:${phone}`}>
                  <Phone className="mr-1 h-4 w-4" /> Contact
                </Button>
              )}
              <Link
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-[9px] border border-[#C8CAC5] bg-white px-3 text-[12px] font-semibold text-[#141716] hover:border-[#173F38] hover:text-[#173F38]"
              >
                <Navigation className="h-4 w-4" /> Directions
              </Link>
            </div>
          </div>

          <div className="mt-6 grid gap-6 border-t border-[#EFEDE7] pt-6 lg:grid-cols-[1fr_320px]">
            <div>
              {bio && (
                <div>
                  <h2 className="text-[15px] font-semibold text-[#141716]">About</h2>
                  <p className="mt-2 text-[13px] leading-6 text-[#57544E]">{bio}</p>
                </div>
              )}

              {isVet && provider.animalTypeIds && provider.animalTypeIds.length > 0 && (
                <div className={bio ? "mt-5" : ""}>
                  <h2 className="text-[15px] font-semibold text-[#141716]">Animal Types Treated</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {provider.animalTypeIds.map((id) => (
                      <span
                        key={id}
                        className="rounded-full border border-[#DDDCD7] bg-[#FAF9F6] px-3 py-1.5 text-[11px] font-medium text-[#57544E]"
                      >
                        {animalDisplay(id)}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {provider.specialties.length > 0 && (
                <div className={bio || (isVet && (provider.animalTypeIds?.length ?? 0) > 0) ? "mt-5" : ""}>
                  <h2 className="text-[15px] font-semibold text-[#141716]">Specializations</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {provider.specialties.map((s, i) => (
                      <span
                        key={i}
                        className="rounded bg-[#F8F7F3] px-2.5 py-1 text-[11px] font-medium text-[#68645C] border border-[#E9E4DA]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {provider.services.length > 0 && (
                <div className="mt-5">
                  <h2 className="text-[15px] font-semibold text-[#141716]">Services</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {provider.services.map((s, i) => (
                      <span
                        key={i}
                        className="rounded bg-[#F8F7F3] px-2.5 py-1 text-[11px] font-medium text-[#68645C] border border-[#E9E4DA]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {related.length > 0 && (
                <div className="mt-8">
                  <h2 className="text-[15px] font-semibold text-[#141716]">Related Veterinary Providers</h2>
                  <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {related.map((vet) => (
                      <VeterinaryProviderCard key={vet.id} vet={vet} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="h-fit rounded-[16px] border border-[#DDDCD7] bg-[#FAF9F6] p-5">
              <h2 className="text-[15px] font-semibold text-[#141716]">Practice &amp; Contact</h2>
              <div className="mt-4 space-y-3 text-[12px] text-[#57544E]">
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
              <div className="mt-4 flex flex-col gap-2">
                <Link
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-full items-center justify-center gap-2 rounded-[10px] bg-[#173F38] text-[13px] font-semibold text-white hover:bg-[#204B43]"
                >
                  <Navigation className="h-4 w-4" /> Directions
                </Link>
                {phone && (
                  <Button variant="outline" size="sm" href={`tel:${phone}`} className="w-full">
                    <Phone className="mr-1.5 h-4 w-4" /> Call
                  </Button>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
