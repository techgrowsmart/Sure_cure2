"use client";

import { useSOSCare } from "./SOSCareProvider";
import { cn } from "@/lib/utils";
import SureCureAmbulance from "@/components/ui/SureCureAmbulance";

export default function SOSButton({ compact = false, className }: { compact?: boolean; className?: string }) {
  const openSOS = useSOSCare();
  return <button type="button" onClick={openSOS} aria-label="Book emergency SOS care" className={cn("group flex items-center justify-center gap-3 bg-[#A42727] font-semibold text-white transition-colors hover:bg-[#8F2020] active:scale-[0.99]", compact ? "w-full rounded-md px-3 py-2.5 text-[13px]" : "rounded-[10px] px-4 py-2.5 text-[12px]", className)}>
    <SureCureAmbulance size="sm" animated className="shrink-0 transition-transform duration-150 group-hover:translate-x-1" />
    <span>Book SOS Care</span>
  </button>;
}
