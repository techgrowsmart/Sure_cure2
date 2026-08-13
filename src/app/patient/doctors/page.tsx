import { Suspense } from "react";
import DoctorsPageClient from "./DoctorsPageClient";
import { listDoctorsFromDatabase } from "@/modules/doctors/prisma-repository";

export const dynamic = "force-dynamic";
export default async function DoctorsPage() {
  const doctors = await listDoctorsFromDatabase();
  return (
    <Suspense fallback={<div className="p-6 text-[14px] text-[#68645C]">Loading doctors…</div>}>
      <DoctorsPageClient doctors={doctors} />
    </Suspense>
  );
}
