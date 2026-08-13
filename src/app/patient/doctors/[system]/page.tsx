import { notFound } from "next/navigation";
import { Suspense } from "react";
import { doctorSystems } from "@/data/medical-categories";
import { getCanonicalDoctorCategoryId } from "@/data/medical-categories";
import DoctorsPageClient from "@/app/patient/doctors/DoctorsPageClient";
import { listDoctorsFromDatabase } from "@/modules/doctors/prisma-repository";

export default async function DoctorSystemPage({
  params,
}: {
  params: Promise<{ system: string }>;
}) {
  const { system } = await params;
  const canonicalSystem = system === "ayurveda" ? "ayurvedic" : system === "homeopathy" ? "homeopathic" : system;
  const systemDef = doctorSystems.find((s) => s.id === canonicalSystem);
  if (!systemDef) notFound();
  const doctors = await listDoctorsFromDatabase();

  return (
    <Suspense fallback={<div className="p-6 text-[14px] text-[#68645C]">Loading doctors…</div>}>
      <DoctorsPageClient
        doctors={doctors}
        preselectedSystem={systemDef.id}
        preselectedCategoryIds={[getCanonicalDoctorCategoryId(systemDef.id)]}
      />
    </Suspense>
  );
}
