"use client";

import Link from "next/link";
import { discoveryCategories } from "@/data/medical-categories";
import {
  getDoctorSystems,
  getHospitalTypes,
  getHospitalDepartments,
  getVeterinaryAnimalTypes,
  getVeterinarySpecialties,
  getVeterinaryServiceTypes,
  getPetCareBusinessTypes,
  getPetCareServiceFilters,
  getBloodBankTypes,
  getBloodBankServices,
} from "@/data/medical-categories";
import { Stethoscope, Building2, TestTube, Pill, Droplet, Ambulance, Heart, Store } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SearchBar from "@/components/shared/SearchBar";
import Panel from "@/components/shared/Panel";
import { useState } from "react";
import { searchMedicalCategories, type SearchableCategoryEntry } from "@/data/medical-categories";

const iconMap: Record<string, LucideIcon> = {
  stethoscope: Stethoscope,
  building: Building2,
  flask: TestTube,
  scan: TestTube,
  pill: Pill,
  droplets: Droplet,
  ambulance: Ambulance,
  paw: Heart,
};

interface SectionProps {
  title: string;
  categories: { id: string; label: string; href: string }[];
}

function Section({ title, categories }: SectionProps) {
  return (
    <Panel padding="md" className="mb-6">
      <h2 className="text-[16px] font-bold text-[#141716] mb-4 uppercase tracking-wider">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {categories.map((c) => (
          <Link
            key={c.id}
            href={c.href}
            className="rounded-[10px] border border-[#E9E4DA] bg-white p-3 text-[13px] font-medium text-[#57544E] hover:border-[#173F38] hover:text-[#173F38] transition-all"
          >
            {c.label}
          </Link>
        ))}
      </div>
    </Panel>
  );
}

export default function CategoriesPage() {
  const [query, setQuery] = useState("");
  const searchResults: SearchableCategoryEntry[] = query.trim() ? searchMedicalCategories(query) : [];

  const humanHealthcare = [
    ...getDoctorSystems().map((s) => ({ id: s.id, label: s.label, href: `/patient/doctors?system=${s.id}` })),
    ...getHospitalTypes().map((t) => ({ id: t.id, label: t.label, href: `/patient/hospitals?type=${t.id}` })),
    ...getHospitalDepartments().slice(0, 12).map((d) => ({ id: d.id, label: d.label, href: `/patient/hospitals?department=${d.id}` })),
  ];

  const veterinary = [
    ...getVeterinaryAnimalTypes().map((c) => ({ id: c.id, label: c.label, href: `/patient/veterinary?animal=${c.id}` })),
    ...getVeterinarySpecialties().map((c) => ({ id: c.id, label: c.label, href: `/patient/veterinary?specialty=${c.id}` })),
    ...getVeterinaryServiceTypes().map((c) => ({ id: c.id, label: c.label, href: `/patient/veterinary?service=${c.id}` })),
  ];

  const petCare = [
    ...getPetCareBusinessTypes().map((c) => ({ id: c.id, label: c.label, href: `/patient/pet-care?filter=${c.id}` })),
    ...getPetCareServiceFilters().map((c) => ({ id: c.id, label: c.label, href: `/patient/pet-care?filter=${c.id}` })),
  ];

  const emergency = [
    ...getBloodBankTypes().map((c) => ({ id: c.id, label: c.label, href: `/patient/blood-banks?filter=${c.id}` })),
    ...getBloodBankServices().map((c) => ({ id: c.id, label: c.label, href: `/patient/blood-banks?filter=${c.id}` })),
  ];

  return (
    <div className="p-6">
      <PageHeader title="Browse Categories" description="All SureCure care and service categories" />

      <div className="mb-6">
        <SearchBar placeholder="Search categories..." defaultValue={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      {query.trim() ? (
        <Panel padding="md" className="mb-6">
          <h2 className="text-[16px] font-bold text-[#141716] mb-4">Search Results</h2>
          {searchResults.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {searchResults.map((r) => (
                <Link
                  key={`${r.namespace}-${r.id}`}
                  href={`/search?q=${encodeURIComponent(r.label)}`}
                  className="rounded-[10px] border border-[#E9E4DA] bg-white p-3 text-[13px] font-medium text-[#57544E] hover:border-[#173F38] hover:text-[#173F38] transition-all"
                >
                  {r.label} <span className="text-[11px] text-[#68645C]">· {r.namespaceLabel}</span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-[13px] text-[#68645C]">No matching categories</p>
          )}
        </Panel>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
            {discoveryCategories.map((c) => {
              const Icon = iconMap[c.iconFamily ?? ""] ?? Heart;
              return (
                <Link
                  key={c.id}
                  href={c.route ?? `/patient/${c.id}`}
                  className="rounded-[12px] border border-[#C8CAC5] bg-white p-4 hover:-translate-y-0.5 hover:border-[#173F38] hover:shadow-[0_8px_22px_rgba(23,63,56,0.07)] transition-all"
                >
                  <Icon className="w-6 h-6 text-[#173F38] mb-3" />
                  <h3 className="font-medium text-[#141716] text-[13px]">{c.label}</h3>
                </Link>
              );
            })}
          </div>
          <Section title="Human Healthcare" categories={humanHealthcare} />
          <Section title="Veterinary" categories={veterinary} />
          <Section title="Pet Care" categories={petCare} />
          <Section title="Emergency & Support" categories={emergency} />
        </>
      )}
    </div>
  );
}
