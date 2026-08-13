"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getSession } from "@/lib/prototype-auth";

function roleFallbackHref(): string {
  const role = getSession()?.role;
  switch (role) {
    case "doctor":
      return "/doctor/dashboard";
    case "vendor":
      return "/vendor/dashboard";
    case "ambulance":
      return "/ambulance/dashboard";
    case "medical-representative":
      return "/medical-representative/dashboard";
    default:
      return "/patient/dashboard";
  }
}

export default function SmartBackButton({
  label = "Back",
  fallbackHref,
  className = "inline-flex items-center gap-2 text-[12px] font-medium text-[#57544E] hover:text-[#173F38]",
}: {
  label?: string;
  fallbackHref?: string;
  className?: string;
}) {
  const router = useRouter();

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
      return;
    }
    router.push(fallbackHref ?? roleFallbackHref());
  };

  return (
    <button type="button" onClick={handleBack} className={className}>
      <ArrowLeft className="h-4 w-4" />
      {label}
    </button>
  );
}
