import { Suspense } from "react";
import VeterinaryPageClient from "./VeterinaryPageClient";

export default function VeterinaryPage() {
  return (
    <Suspense fallback={<div className="p-6 text-[14px] text-[#68645C]">Loading...</div>}>
      <VeterinaryPageClient />
    </Suspense>
  );
}
