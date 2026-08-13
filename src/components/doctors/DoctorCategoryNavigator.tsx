"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  doctorSystems,
  getDoctorSystems,
  getDoctorSpecialties,
  getDoctorSpecialtyGroupId,
  getDoctorSpecialtyLabel,
} from "@/data/medical-categories";
import { Stethoscope, ChevronRight } from "lucide-react";

const SYSTEM_ICONS: Record<string, string> = {
  allopathic: "🩺",
  ayurvedic: "🌿",
  homeopathic: "⚗️",
  unani: "🧪",
  siddha: "🔥",
  "yoga-naturopathy": "🧘",
  "sowa-rigpa": "🍃",
};

function countDoctorsForSystem(systemId: string, doctors: { medicalSystemId?: string }[]) {
  if (systemId === "all") return doctors.length;
  return doctors.filter((d) => d.medicalSystemId === systemId).length;
}

export function MedicalSystemCard({
  system,
  count,
}: {
  system: { id: string; label: string; description?: string };
  count: number;
}) {
  return (
    <Link
      href={`/patient/doctors/${system.id}`}
      className="group flex items-center gap-4 rounded-[14px] border border-[#E9E4DA] bg-white p-4 shadow-[0_2px_10px_rgba(23,63,56,0.03)] transition-all hover:border-[#173F38] hover:shadow-[0_4px_18px_rgba(23,63,56,0.06)]"
    >
      <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[12px] bg-[#DCE9E6] text-[22px]">
        {SYSTEM_ICONS[system.id] ?? "🩺"}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-[15px] font-semibold text-[#141716] group-hover:text-[#173F38]">
          {system.label}
        </h3>
        <p className="truncate text-[12px] text-[#68645C]">{system.description}</p>
        <p className="mt-0.5 text-[11px] font-medium text-[#173F38]">{count} providers</p>
      </div>
      <ChevronRight className="h-4 w-4 shrink-0 text-[#8A8780] group-hover:text-[#173F38]" />
    </Link>
  );
}

export function SpecialtyCard({
  systemId,
  specialtyId,
  count,
  description,
}: {
  systemId: string;
  specialtyId: string;
  count: number;
  description?: string;
}) {
  const label = getDoctorSpecialtyLabel(systemId, specialtyId);
  return (
    <Link
      href={`/patient/doctors/${systemId}/${specialtyId}`}
      className="group flex h-full flex-col rounded-[14px] border border-[#E9E4DA] bg-white p-4 shadow-[0_2px_10px_rgba(23,63,56,0.03)] transition-all hover:border-[#173F38] hover:shadow-[0_4px_18px_rgba(23,63,56,0.06)]"
    >
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#DCE9E6] text-[#173F38]">
        <Stethoscope className="h-5 w-5" />
      </div>
      <h3 className="text-[15px] font-semibold text-[#141716] group-hover:text-[#173F38]">{label}</h3>
      <p className="mt-0.5 line-clamp-2 text-[12px] text-[#68645C]">{description ?? ""}</p>
      <p className="mt-auto pt-2 text-[11px] font-medium text-[#173F38]">{count} providers</p>
    </Link>
  );
}

export function SpecialtyBreadcrumb({
  systemId,
  specialtyId,
}: {
  systemId: string;
  specialtyId?: string;
}) {
  const system = doctorSystems.find((s) => s.id === systemId);
  const groupId = specialtyId ? getDoctorSpecialtyGroupId(systemId, specialtyId) : undefined;
  const group = groupId ? system?.groups.find((g) => g.id === groupId) : undefined;
  const groupLabel = group?.label;
  const specialtyLabel = specialtyId ? getDoctorSpecialtyLabel(systemId, specialtyId) : undefined;

  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-2 text-[13px] text-[#68645C]">
        <li>
          <Link href="/patient/doctors" className="text-[#173F38] hover:underline">
            Doctors
          </Link>
        </li>
        <li className="text-[#C8CAC5]">/</li>
        <li>
          <Link href={`/patient/doctors/${systemId}`} className="text-[#173F38] hover:underline">
            {system?.label ?? systemId}
          </Link>
        </li>
        {specialtyId && (
          <>
            <li className="text-[#C8CAC5]">/</li>
            <li className="text-[#141716] font-medium" aria-current="page">{specialtyLabel}</li>
          </>
        )}
      </ol>
      {groupLabel && !specialtyId && (
        <p className="mt-1 text-[12px] text-[#68645C]">{groupLabel}</p>
      )}
    </nav>
  );
}

export default function DoctorCategoryNavigator({
  preselectedSystem,
  doctors,
  limit = 6,
}: {
  preselectedSystem?: string;
  doctors: { medicalSystemId?: string; specializationId?: string }[];
  limit?: number;
}) {
  const systems = useMemo(() => getDoctorSystems(), []);
  const allSpecialties = useMemo(
    () => (preselectedSystem ? getDoctorSpecialties(preselectedSystem) : []),
    [preselectedSystem],
  );

  const specialtyCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const d of doctors) {
      if (d.medicalSystemId === preselectedSystem && d.specializationId) {
        counts[d.specializationId] = (counts[d.specializationId] ?? 0) + 1;
      }
    }
    return counts;
  }, [doctors, preselectedSystem]);

  const displayedSpecialties = useMemo(
    () =>
      allSpecialties
        .map((s) => ({ ...s, count: specialtyCounts[s.id] ?? 0 }))
        .filter((s) => s.count > 0)
        .sort((a, b) => b.count - a.count)
        .slice(0, limit),
    [allSpecialties, specialtyCounts, limit],
  );

  if (!preselectedSystem) {
    return (
      <section className="mb-8" aria-label="Medical Systems">
        <h2 className="mb-4 text-[18px] font-semibold text-[#141716]">Browse by Medical System</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {systems.map((s) => (
            <MedicalSystemCard key={s.id} system={s} count={countDoctorsForSystem(s.id, doctors)} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="mb-8" aria-label="Specialties">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-[18px] font-semibold text-[#141716]">Popular Specialties</h2>
        <Link
          href="/patient/doctors"
          className="text-[13px] text-[#173F38] hover:underline"
        >
          All systems
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {displayedSpecialties.map((s) => (
          <SpecialtyCard key={s.id} systemId={preselectedSystem} specialtyId={s.id} count={s.count} description={s.description} />
        ))}
      </div>
    </section>
  );
}

