"use client";

import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, MapPin } from "lucide-react";
import SpotlightCarousel from "@/components/spotlight/SpotlightCarousel";
import { getActiveDoctorSpotlights, getActiveVeterinarianSpotlights, getActiveVendorSpotlights } from "@/lib/spotlight/selectors";
import { getProviderById } from "@/lib/providers/resolver";
import { getPatientFacilityProfileRoute, getPatientProviderProfileRoute } from "@/lib/routes/providers";

type Lane = "doctor" | "vet" | "hospital-lab" | "blood-pharmacy";

export default function ThoughtsSpotlightLane({ lane, direction }: { lane: Lane; direction: "left" | "right" }) {
  const context = { location: "Siliguri, West Bengal" };
  const profiles = lane === "doctor"
    ? getActiveDoctorSpotlights(context).map(item => ({ id: item.doctorId, subscriptionId: item.subscriptionId, name: item.name, image: item.image, category: item.specialty, detail: item.facility, cta: "View Profile", kind: "provider" as const }))
    : lane === "vet"
      ? getActiveVeterinarianSpotlights(context).map(item => ({ id: item.vetId, subscriptionId: item.subscriptionId, name: item.name, image: item.image, category: "Veterinary Medicine", detail: item.clinic, cta: "View Profile", kind: "provider" as const }))
      : getActiveVendorSpotlights(context).filter(item => lane === "hospital-lab" ? ["hospital", "diagnostic-center", "diagnostic-centre", "lab", "multispecialty-hospital"].some(type => item.type.includes(type)) : item.type.includes("blood") || item.type.includes("pharmacy")).map(item => ({ id: item.vendorId, subscriptionId: item.subscriptionId, name: item.name, image: item.image, category: item.type.replace(/-/g, " "), detail: item.location, cta: item.type.includes("pharmacy") ? "View Store" : "View Centre", kind: "facility" as const }));
  if (!profiles.length) return null;
  const title = lane === "doctor" ? "Doctor Spotlight" : lane === "vet" ? "Veterinary Spotlight" : lane === "hospital-lab" ? "Hospital & Diagnostic Spotlight" : "Blood Bank & Pharmacy Spotlight";
  return <section className="overflow-hidden rounded-[18px] border border-[#DCE5E1] bg-[#F1F7F5] py-4" aria-label={title}><div className="mb-3 flex items-center justify-between px-4"><h2 className="text-[13px] font-semibold text-[#173F38]">{title}</h2><span className="text-[9px] font-semibold uppercase tracking-[0.13em] text-[#697F79]">SPOTLIGHT · Sponsored</span></div><SpotlightCarousel direction={direction} duration={68} gap={12} ariaLabel={title}>{profiles.map(profile => <ProfileItem key={profile.subscriptionId} profile={profile} />)}</SpotlightCarousel></section>;
}

function ProfileItem({ profile }: { profile: { id: string; name: string; image: string; category: string; detail: string; cta: string; kind: "provider" | "facility" } }) {
  const provider = getProviderById(profile.id);
  if (!provider) return null;
  const href = profile.kind === "provider" ? getPatientProviderProfileRoute(provider, "thoughts") : getPatientFacilityProfileRoute(provider, "thoughts");
  return <article className="flex h-[112px] w-[300px] items-center gap-3 rounded-[15px] border border-[#D8E2DE] bg-white p-3 shadow-sm"><div className="relative h-[76px] w-[76px] shrink-0 overflow-hidden rounded-[12px] bg-[#E8ECE9]"><Image src={profile.image || provider.image || "/demo/fallback/hospital.jpg"} alt={profile.name} fill className="object-cover" sizes="76px" /></div><div className="min-w-0 flex-1"><div className="flex items-center gap-1"><h3 className="truncate text-[12px] font-semibold text-[#141716]">{profile.name}</h3>{provider.verified && <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#286C63]" />}</div><p className="mt-0.5 truncate capitalize text-[10px] font-medium text-[#315D54]">{profile.category}</p><p className="mt-1 flex items-center gap-1 truncate text-[9px] text-[#77736C]"><MapPin className="h-3 w-3 shrink-0" />{profile.detail}</p><Link href={href} className="mt-2 inline-flex text-[10px] font-semibold text-[#173F38] hover:underline">{profile.cta}</Link></div></article>;
}
