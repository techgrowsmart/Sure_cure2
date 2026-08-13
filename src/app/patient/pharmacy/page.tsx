import { Suspense } from "react";
import PharmacyPageClient from "./PharmacyPageClient";

export default function PharmacyPage() {
  return (
    <Suspense fallback={<div className="p-6 text-[14px] text-[#68645C]">Loading pharmacies…</div>}>
      <PharmacyPageClient />
    </Suspense>
  );
}
