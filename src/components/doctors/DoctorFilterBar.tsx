"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Check, ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import {
  getDoctorSpecialtyGroups,
  getDoctorSpecialtyLabel,
  getDoctorSystems,
} from "@/data/medical-categories";
import { cn } from "@/lib/utils";

export type ConsultationMode = "in-person" | "video" | "home-visit";

export interface DoctorFilterState {
  medicalSystemId?: string;
  specialtyId?: string;
  availability?: "today" | "tomorrow" | "24h";
  distanceKm?: number;
  minimumRating?: number;
  consultationModes?: ConsultationMode[];
}

interface DoctorFilterBarProps {
  filters: DoctorFilterState;
  onChange: (filters: DoctorFilterState) => void;
  resultCount: number;
}

const AVAILABILITY = [
  { id: "today", label: "Available Today" },
  { id: "tomorrow", label: "Available Tomorrow" },
  { id: "24h", label: "Within 24 hours" },
] as const;

const DISTANCES = [2, 5, 10, 25] as const;
const RATINGS = [4, 4.5, 5] as const;
const CONSULTATION = [
  { id: "in-person", label: "In-person" },
  { id: "video", label: "Video Consult" },
  { id: "home-visit", label: "Home Visit" },
] as const;

const POPULAR_SPECIALTY_IDS = [
  "general-physician",
  "cardiology",
  "dermatology",
  "pediatric-medicine",
  "orthopedic-surgery",
  "obstetrics-gynecology",
];

export default function DoctorFilterBar({ filters, onChange, resultCount }: DoctorFilterBarProps) {
  const [open, setOpen] = useState<string>();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [specialtySearch, setSpecialtySearch] = useState("");

  const systems = useMemo(() => getDoctorSystems(), []);
  const specialtyGroups = useMemo(
    () => getDoctorSpecialtyGroups(filters.medicalSystemId),
    [filters.medicalSystemId],
  );

  const update = (patch: Partial<DoctorFilterState>) => onChange({ ...filters, ...patch });
  const setSystem = (medicalSystemId?: string) => {
    onChange({ ...filters, medicalSystemId, specialtyId: undefined });
    setSpecialtySearch("");
    setOpen(undefined);
  };
  const setSpecialty = (specialtyId?: string) => {
    update({ specialtyId });
    setOpen(undefined);
  };
  const toggleMode = (mode: ConsultationMode) => {
    const modes = new Set(filters.consultationModes ?? []);
    if (modes.has(mode)) modes.delete(mode);
    else modes.add(mode);
    update({ consultationModes: [...modes] });
  };
  const clearAll = () => onChange({});

  const selectedCount = [
    filters.medicalSystemId,
    filters.specialtyId,
    filters.availability,
    filters.distanceKm,
    filters.minimumRating,
    ...(filters.consultationModes ?? []),
  ].filter(Boolean).length;

  const systemLabel = systems.find(system => system.id === filters.medicalSystemId)?.label;
  const specialtyLabel = filters.specialtyId
    ? getDoctorSpecialtyLabel(filters.medicalSystemId ?? "", filters.specialtyId)
    : undefined;

  const chips = [
    systemLabel && { label: systemLabel, remove: () => setSystem() },
    specialtyLabel && { label: specialtyLabel, remove: () => update({ specialtyId: undefined }) },
    filters.availability && {
      label: AVAILABILITY.find(option => option.id === filters.availability)?.label ?? filters.availability,
      remove: () => update({ availability: undefined }),
    },
    filters.distanceKm && { label: `Within ${filters.distanceKm} km`, remove: () => update({ distanceKm: undefined }) },
    filters.minimumRating && { label: `${filters.minimumRating}+ rating`, remove: () => update({ minimumRating: undefined }) },
    ...(filters.consultationModes ?? []).map(mode => ({
      label: CONSULTATION.find(option => option.id === mode)?.label ?? mode,
      remove: () => toggleMode(mode),
    })),
  ].filter((chip): chip is { label: string; remove: () => void } => Boolean(chip));

  const specialtyMenu = (
    <SpecialtyMenu
      groups={specialtyGroups}
      selectedId={filters.specialtyId}
      search={specialtySearch}
      onSearch={setSpecialtySearch}
      onSelect={setSpecialty}
    />
  );

  return (
    <div className="min-w-0">
      <div className="hidden flex-wrap items-center gap-2 md:flex">
        <FilterDropdown label="Medical System" value={systemLabel} open={open === "system"} onToggle={() => setOpen(open === "system" ? undefined : "system")}>
          <MenuItem label="All Systems" selected={!filters.medicalSystemId} onClick={() => setSystem()} />
          {systems.map(system => <MenuItem key={system.id} label={system.label} selected={filters.medicalSystemId === system.id} onClick={() => setSystem(system.id)} />)}
        </FilterDropdown>
        <FilterDropdown label="Specialty" value={specialtyLabel} open={open === "specialty"} wide onToggle={() => setOpen(open === "specialty" ? undefined : "specialty")}>
          {specialtyMenu}
        </FilterDropdown>
        <FilterDropdown label="Availability" value={AVAILABILITY.find(option => option.id === filters.availability)?.label} open={open === "availability"} onToggle={() => setOpen(open === "availability" ? undefined : "availability")}>
          <MenuItem label="Any availability" selected={!filters.availability} onClick={() => { update({ availability: undefined }); setOpen(undefined); }} />
          {AVAILABILITY.map(option => <MenuItem key={option.id} label={option.label} selected={filters.availability === option.id} onClick={() => { update({ availability: option.id }); setOpen(undefined); }} />)}
        </FilterDropdown>
        <FilterDropdown label="Distance" value={filters.distanceKm ? `Within ${filters.distanceKm} km` : undefined} open={open === "distance"} onToggle={() => setOpen(open === "distance" ? undefined : "distance")}>
          <MenuItem label="Any distance" selected={!filters.distanceKm} onClick={() => { update({ distanceKm: undefined }); setOpen(undefined); }} />
          {DISTANCES.map(distance => <MenuItem key={distance} label={`Within ${distance} km`} selected={filters.distanceKm === distance} onClick={() => { update({ distanceKm: distance }); setOpen(undefined); }} />)}
        </FilterDropdown>
        <FilterDropdown label="Rating" value={filters.minimumRating ? `${filters.minimumRating}+` : undefined} open={open === "rating"} onToggle={() => setOpen(open === "rating" ? undefined : "rating")}>
          <MenuItem label="Any rating" selected={!filters.minimumRating} onClick={() => { update({ minimumRating: undefined }); setOpen(undefined); }} />
          {RATINGS.map(rating => <MenuItem key={rating} label={`${rating}+ stars`} selected={filters.minimumRating === rating} onClick={() => { update({ minimumRating: rating }); setOpen(undefined); }} />)}
        </FilterDropdown>
        <FilterDropdown label="Consultation" value={(filters.consultationModes?.length ?? 0) > 0 ? `${filters.consultationModes?.length} selected` : undefined} open={open === "consultation"} onToggle={() => setOpen(open === "consultation" ? undefined : "consultation")}>
          {CONSULTATION.map(mode => <MenuItem key={mode.id} label={mode.label} selected={filters.consultationModes?.includes(mode.id)} onClick={() => toggleMode(mode.id)} multi />)}
        </FilterDropdown>
        <Toggle label="Video Consult" active={filters.consultationModes?.includes("video") ?? false} onClick={() => toggleMode("video")} />
        <Toggle label="Home Visit" active={filters.consultationModes?.includes("home-visit") ?? false} onClick={() => toggleMode("home-visit")} />
      </div>

      <button type="button" onClick={() => setMobileOpen(true)} className="flex h-9 items-center gap-2 rounded-[9px] border border-[#C8CAC5] bg-[#FFFDF9] px-3 text-[13px] font-semibold text-[#173F38] md:hidden">
        <SlidersHorizontal className="h-4 w-4" /> Filters{selectedCount ? ` ${selectedCount}` : ""}
      </button>

      {chips.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2" aria-label="Selected filters">
          {chips.map(chip => (
            <button key={chip.label} type="button" onClick={chip.remove} className="inline-flex h-7 items-center gap-1.5 rounded-full border border-[#D8DED9] bg-[#F5F8F6] px-2.5 text-[12px] font-medium text-[#315D54]">
              {chip.label}<X className="h-3 w-3" />
            </button>
          ))}
          <button type="button" onClick={clearAll} className="h-7 px-1 text-[12px] font-semibold text-[#68645C] hover:text-[#173F38]">Clear All</button>
        </div>
      )}

      {mobileOpen && (
        <div className="fixed inset-0 z-[70] md:hidden" role="dialog" aria-modal="true" aria-label="Doctor filters">
          <button type="button" aria-label="Close filters" className="absolute inset-0 bg-black/35" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-[22px] bg-[#FFFDF9] px-5 pb-5 pt-4 shadow-2xl">
            <div className="mb-2 flex items-center justify-between"><h2 className="text-[17px] font-semibold text-[#141716]">Filters</h2><button type="button" onClick={() => setMobileOpen(false)} className="p-2"><X className="h-5 w-5" /></button></div>
            <MobileSection title="Medical System"><div className="grid grid-cols-2 gap-2"><MobileChoice label="All Systems" active={!filters.medicalSystemId} onClick={() => setSystem()} />{systems.map(system => <MobileChoice key={system.id} label={system.label} active={filters.medicalSystemId === system.id} onClick={() => setSystem(system.id)} />)}</div></MobileSection>
            <MobileSection title="Specialty">{specialtyMenu}</MobileSection>
            <MobileSection title="Availability"><div className="flex flex-wrap gap-2">{AVAILABILITY.map(option => <MobileChoice key={option.id} label={option.label} active={filters.availability === option.id} onClick={() => update({ availability: filters.availability === option.id ? undefined : option.id })} />)}</div></MobileSection>
            <MobileSection title="Distance"><div className="flex flex-wrap gap-2">{DISTANCES.map(distance => <MobileChoice key={distance} label={`${distance} km`} active={filters.distanceKm === distance} onClick={() => update({ distanceKm: filters.distanceKm === distance ? undefined : distance })} />)}</div></MobileSection>
            <MobileSection title="Rating"><div className="flex flex-wrap gap-2">{RATINGS.map(rating => <MobileChoice key={rating} label={`${rating}+ stars`} active={filters.minimumRating === rating} onClick={() => update({ minimumRating: filters.minimumRating === rating ? undefined : rating })} />)}</div></MobileSection>
            <MobileSection title="Consultation Mode"><div className="flex flex-wrap gap-2">{CONSULTATION.map(mode => <MobileChoice key={mode.id} label={mode.label} active={filters.consultationModes?.includes(mode.id) ?? false} onClick={() => toggleMode(mode.id)} />)}</div></MobileSection>
            <div className="sticky bottom-0 -mx-5 mt-3 grid grid-cols-2 gap-3 border-t border-[#E9E4DA] bg-[#FFFDF9] px-5 pt-4"><button type="button" onClick={clearAll} className="h-11 rounded-[10px] border border-[#C8CAC5] text-[13px] font-semibold">Clear All</button><button type="button" onClick={() => setMobileOpen(false)} className="h-11 rounded-[10px] bg-[#173F38] text-[13px] font-semibold text-white">Show {resultCount} results</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterDropdown({ label, value, open, wide, onToggle, children }: { label: string; value?: string; open: boolean; wide?: boolean; onToggle: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent) => { if (ref.current && !ref.current.contains(event.target as Node)) onToggle(); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open, onToggle]);
  return <div ref={ref} className="relative"><button type="button" onClick={onToggle} aria-expanded={open} className={cn("flex h-9 max-w-[190px] items-center gap-1.5 rounded-[9px] border bg-[#FFFDF9] px-3 text-[13px] font-medium transition-colors", value ? "border-[#73968E] bg-[#F2F7F5] text-[#173F38]" : "border-[#D5D3CC] text-[#343735] hover:border-[#77958E]")}><span className="truncate">{value ?? label}</span><ChevronDown className={cn("h-3.5 w-3.5 shrink-0 transition-transform", open && "rotate-180")} /></button>{open && <div className={cn("absolute left-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-[16px] border border-[#E5E1D8] bg-[#FFFDF9] p-2 shadow-[0_14px_40px_rgba(31,43,39,0.14)]", wide ? "w-[340px]" : "w-[230px]")}>{children}</div>}</div>;
}

function MenuItem({ label, selected, onClick, multi = false }: { label: string; selected?: boolean; onClick: () => void; multi?: boolean }) {
  return <button type="button" onClick={onClick} className={cn("flex w-full items-center justify-between rounded-[9px] px-3 py-2 text-left text-[13px] hover:bg-[#F4F5F1]", selected && "bg-[#EAF2EF] font-semibold text-[#173F38]")}><span>{label}</span>{selected && <Check className="h-4 w-4" />}{multi && !selected && <span className="h-4 w-4 rounded border border-[#C8CAC5]" />}</button>;
}

function SpecialtyMenu({ groups, selectedId, search, onSearch, onSelect }: { groups: ReturnType<typeof getDoctorSpecialtyGroups>; selectedId?: string; search: string; onSearch: (value: string) => void; onSelect: (id?: string) => void }) {
  const query = search.trim().toLowerCase();
  const visibleGroups = groups.map(group => ({ ...group, categories: group.categories.filter(item => !query || `${item.label} ${item.description ?? ""} ${(item.searchTerms ?? []).join(" ")}`.toLowerCase().includes(query)) })).filter(group => group.categories.length);
  const flat = groups.flatMap(group => group.categories);
  const popular = POPULAR_SPECIALTY_IDS.map(id => flat.find(item => item.id === id)).filter((item): item is NonNullable<typeof item> => Boolean(item));
  return <><label className="m-1 flex h-9 items-center gap-2 rounded-[9px] border border-[#D8D6CF] bg-white px-3"><Search className="h-4 w-4 text-[#85817A]" /><input value={search} onChange={event => onSearch(event.target.value)} placeholder="Search specialties..." className="min-w-0 flex-1 bg-transparent text-[13px] outline-none" /></label><div className="mt-2 max-h-[310px] overflow-y-auto pr-1 [scrollbar-width:thin]"><MenuItem label="All Specialties" selected={!selectedId} onClick={() => onSelect()} />{!query && popular.length > 0 && <SpecialtyGroup label="Popular">{popular.map(item => <MenuItem key={item.id} label={item.label} selected={selectedId === item.id} onClick={() => onSelect(item.id)} />)}</SpecialtyGroup>}{visibleGroups.map(group => <SpecialtyGroup key={group.id} label={group.label}>{group.categories.map(item => <MenuItem key={item.id} label={item.label} selected={selectedId === item.id} onClick={() => onSelect(item.id)} />)}</SpecialtyGroup>)}{visibleGroups.length === 0 && <p className="px-3 py-6 text-center text-[13px] text-[#77736C]">No specialties found</p>}</div></>;
}

function SpecialtyGroup({ label, children }: { label: string; children: ReactNode }) { return <div className="mt-2 border-t border-[#EEEAE2] pt-2"><p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#8A8780]">{label}</p>{children}</div>; }
function Toggle({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) { return <button type="button" onClick={onClick} className={cn("h-9 rounded-[9px] border px-3 text-[13px] font-medium", active ? "border-[#73968E] bg-[#EAF2EF] text-[#173F38]" : "border-[#D5D3CC] bg-[#FFFDF9] text-[#343735]")}>{label}</button>; }
function MobileSection({ title, children }: { title: string; children: ReactNode }) { return <section className="border-b border-[#E9E4DA] py-4"><h3 className="mb-3 text-[14px] font-semibold text-[#141716]">{title}</h3>{children}</section>; }
function MobileChoice({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) { return <button type="button" onClick={onClick} className={cn("min-h-9 rounded-[9px] border px-3 py-2 text-[12px] font-medium", active ? "border-[#73968E] bg-[#EAF2EF] text-[#173F38]" : "border-[#D8D6CF] bg-white text-[#57544E]")}>{label}</button>; }
