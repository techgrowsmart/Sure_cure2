import { Suspense } from "react";
import LabsPageClient from "./LabsPageClient";
import { listFacilities } from "@/modules/facilities/prisma-repository";
import { OrganizationType } from "@/generated/prisma/enums";

export const dynamic = "force-dynamic";
export default async function LabsPage() {
  const facilities = await listFacilities([OrganizationType.LAB, OrganizationType.DIAGNOSTIC_CENTRE]);
  return (
    <Suspense fallback={<div className="p-6 text-[14px] text-[#68645C]">Loading labs…</div>}>
      <LabsPageClient facilities={facilities} />
    </Suspense>
  );
}
