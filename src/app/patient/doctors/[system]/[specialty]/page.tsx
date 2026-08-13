import { notFound } from "next/navigation";
import { Suspense } from "react";
import { doctorSystems } from "@/data/medical-categories";
import { getCanonicalDoctorCategoryId } from "@/data/medical-categories";
import DoctorsPageClient from "@/app/patient/doctors/DoctorsPageClient";
import { listDoctorsFromDatabase } from "@/modules/doctors/prisma-repository";

export default async function DoctorSpecialtyPage({
  params,
}: {
  params: Promise<{ system: string; specialty: string }>;
}) {
  const { system, specialty } = await params;
  const canonicalSystem = system === "ayurveda" ? "ayurvedic" : system === "homeopathy" ? "homeopathic" : system;
  const systemDef = doctorSystems.find((s) => s.id === canonicalSystem);
  const validSpecialty = systemDef
    ?.groups.flatMap((g) => g.categories)
    .find((c) => c.id === specialty);
  if (!systemDef || !validSpecialty) notFound();
  const doctors = await listDoctorsFromDatabase();

  return (
    <Suspense
      fallback={<div className="p-6 text-[14px] text-[#68645C]">Loading doctors…</div>}
    >
      <DoctorsPageClient
        doctors={doctors}
        preselectedSystem={systemDef.id}
        preselectedSpecialty={validSpecialty.id}
        preselectedCategoryIds={[
          getCanonicalDoctorCategoryId(systemDef.id, validSpecialty.id),
        ]}
      />
    </Suspense>
  );
}
