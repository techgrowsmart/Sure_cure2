import { Suspense } from "react";
import HospitalsPageClient from "./HospitalsPageClient";
import { listFacilities } from "@/modules/facilities/prisma-repository";
import { OrganizationType } from "@/generated/prisma/enums";

export const dynamic = "force-dynamic";
export default async function HospitalsPage() {
  const facilities = await listFacilities([OrganizationType.HOSPITAL, OrganizationType.CLINIC]);
  return (
    <Suspense fallback={<div className="p-6 text-[14px] text-[#68645C]">Loading hospitals…</div>}>
      <HospitalsPageClient facilities={facilities} />
    </Suspense>
  );
}
