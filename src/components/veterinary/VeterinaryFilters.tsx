"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  getVeterinaryAnimalTypes,
  getVeterinarySpecialties,
  getVeterinaryServiceTypes,
  getCategoryLabel,
} from "@/data/medical-categories";

export interface VeterinaryFiltersState {
  animalType: string[];
  specialty: string[];
  service: string[];
  distance: string;
  rating: string;
  openNow: boolean;
  emergency: boolean;
}

const DISTANCES = ["< 2 km", "2–5 km", "5–10 km", "> 10 km"];
const RATINGS = ["4.0+", "4.5+", "5.0"];

export default function VeterinaryFilters({
  filters,
  onChange,
}: {
  filters: VeterinaryFiltersState;
  onChange: (next: VeterinaryFiltersState) => void;
}) {
  const animalTypes = getVeterinaryAnimalTypes();
  const specialties = getVeterinarySpecialties();
  const services = getVeterinaryServiceTypes();

  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const update = <K extends keyof VeterinaryFiltersState>(key: K, value: VeterinaryFiltersState[K]) => {
    onChange({ ...filters, [key]: value });
  };

  const toggleMulti = (key: "animalType" | "specialty" | "service", id: string) => {
    const set = new Set(filters[key]);
    if (set.has(id)) set.delete(id);
    else set.add(id);
    update(key, Array.from(set));
  };

  const hasSelection =
    filters.animalType.length > 0 ||
    filters.specialty.length > 0 ||
    filters.service.length > 0 ||
    !!filters.distance ||
    !!filters.rating ||
    filters.openNow ||
    filters.emergency;

  const clearAll = () =>
    onChange({
      animalType: [],
      specialty: [],
      service: [],
      distance: "",
      rating: "",
      openNow: false,
      emergency: false,
    });

  const selectedCount =
    filters.animalType.length +
    filters.specialty.length +
    filters.service.length +
    (filters.distance ? 1 : 0) +
    (filters.rating ? 1 : 0) +
    (filters.openNow ? 1 : 0) +
    (filters.emergency ? 1 : 0);

  const chips: { label: string; onRemove: () => void }[] = [];
  filters.animalType.forEach((id) =>
    chips.push({ label: getCategoryLabel("veterinary.animal", id), onRemove: () => toggleMulti("animalType", id) }),
  );
  filters.specialty.forEach((id) =>
    chips.push({ label: getCategoryLabel("veterinary.specialty", id), onRemove: () => toggleMulti("specialty", id) }),
  );
  filters.service.forEach((id) =>
    chips.push({ label: getCategoryLabel("veterinary.service", id), onRemove: () => toggleMulti("service", id) }),
  );
  if (filters.distance) chips.push({ label: filters.distance, onRemove: () => update("distance", "") });
  if (filters.rating) chips.push({ label: `Rating ${filters.rating}`, onRemove: () => update("rating", "") });
  if (filters.openNow) chips.push({ label: "Open Now", onRemove: () => update("openNow", false) });
  if (filters.emergency) chips.push({ label: "Emergency", onRemove: () => update("emergency", false) });

  return (
    <div className="relative">
      <div className="flex flex-wrap items-center gap-2">
        <div className="hidden md:flex md:flex-wrap md:items-center md:gap-2">
          <FilterDropdown
            label="Animal Type"
            active={filters.animalType.length > 0}
            open={open === "animal"}
            onToggle={() => setOpen(open === "animal" ? null : "animal")}
          >
            {animalTypes.map((a) => (
              <CheckboxItem
                key={a.id}
                label={a.label}
                checked={filters.animalType.includes(a.id)}
                onChange={() => toggleMulti("animalType", a.id)}
              />
            ))}
          </FilterDropdown>
          <FilterDropdown
            label="Specialty"
            active={filters.specialty.length > 0}
            open={open === "specialty"}
            onToggle={() => setOpen(open === "specialty" ? null : "specialty")}
          >
            {specialties.map((s) => (
              <CheckboxItem
                key={s.id}
                label={s.label}
                checked={filters.specialty.includes(s.id)}
                onChange={() => toggleMulti("specialty", s.id)}
              />
            ))}
          </FilterDropdown>
          <FilterDropdown
            label="Service"
            active={filters.service.length > 0}
            open={open === "service"}
            onToggle={() => setOpen(open === "service" ? null : "service")}
          >
            {services.map((s) => (
              <CheckboxItem
                key={s.id}
                label={s.label}
                checked={filters.service.includes(s.id)}
                onChange={() => toggleMulti("service", s.id)}
              />
            ))}
          </FilterDropdown>
          <FilterDropdown
            label="Distance"
            active={!!filters.distance}
            open={open === "distance"}
            onToggle={() => setOpen(open === "distance" ? null : "distance")}
          >
            {DISTANCES.map((d) => (
              <RadioItem key={d} label={d} checked={filters.distance === d} onChange={() => update("distance", d)} />
            ))}
          </FilterDropdown>
          <FilterDropdown
            label="Rating"
            active={!!filters.rating}
            open={open === "rating"}
            onToggle={() => setOpen(open === "rating" ? null : "rating")}
          >
            {RATINGS.map((r) => (
              <RadioItem key={r} label={r} checked={filters.rating === r} onChange={() => update("rating", r)} />
            ))}
          </FilterDropdown>
          <ToggleButton
            label="Open Now"
            active={filters.openNow}
            onClick={() => update("openNow", !filters.openNow)}
          />
          <ToggleButton
            label="Emergency"
            active={filters.emergency}
            onClick={() => update("emergency", !filters.emergency)}
          />
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="md:hidden flex h-[34px] items-center gap-1.5 rounded-[9px] border border-[#C8CAC5] bg-white px-3 text-[13px] font-medium text-[#141716] hover:border-[#173F38]"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Filters{selectedCount > 0 ? ` (${selectedCount})` : ""}
        </button>

        {hasSelection && (
          <button
            type="button"
            onClick={clearAll}
            className="flex h-[34px] items-center px-2 text-[12px] font-medium text-[#68645E] hover:text-[#173F38]"
          >
            Clear All
          </button>
        )}
      </div>

      {chips.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {chips.map((chip, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F8F7F3] px-2.5 py-1 text-[11px] font-medium text-[#57544E] border border-[#E9E4DA]"
            >
              {chip.label}
              <button type="button" onClick={chip.onRemove} className="text-[#8A8780] hover:text-[#141716]">
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      {mobileOpen && (
        <MobileDrawer onClose={() => setMobileOpen(false)}>
          <MobileFilterSection title="Animal Type">
            {animalTypes.map((a) => (
              <CheckboxItem
                key={a.id}
                label={a.label}
                checked={filters.animalType.includes(a.id)}
                onChange={() => toggleMulti("animalType", a.id)}
              />
            ))}
          </MobileFilterSection>
          <MobileFilterSection title="Specialty">
            {specialties.map((s) => (
              <CheckboxItem
                key={s.id}
                label={s.label}
                checked={filters.specialty.includes(s.id)}
                onChange={() => toggleMulti("specialty", s.id)}
              />
            ))}
          </MobileFilterSection>
          <MobileFilterSection title="Service">
            {services.map((s) => (
              <CheckboxItem
                key={s.id}
                label={s.label}
                checked={filters.service.includes(s.id)}
                onChange={() => toggleMulti("service", s.id)}
              />
            ))}
          </MobileFilterSection>
          <MobileFilterSection title="Distance">
            {DISTANCES.map((d) => (
              <RadioItem key={d} label={d} checked={filters.distance === d} onChange={() => update("distance", d)} />
            ))}
          </MobileFilterSection>
          <MobileFilterSection title="Rating">
            {RATINGS.map((r) => (
              <RadioItem key={r} label={r} checked={filters.rating === r} onChange={() => update("rating", r)} />
            ))}
          </MobileFilterSection>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={clearAll}
              className="h-10 rounded-[10px] border border-[#C8CAC5] text-[13px] font-medium text-[#57544E] hover:border-[#173F38]"
            >
              Clear All
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="h-10 rounded-[10px] bg-[#173F38] text-[13px] font-semibold text-white hover:bg-[#204B43]"
            >
              Apply Filters
            </button>
          </div>
        </MobileDrawer>
      )}
    </div>
  );
}

function FilterDropdown({
  label,
  active,
  open,
  onToggle,
  children,
}: {
  label: string;
  active: boolean;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handle = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onToggle();
    };
    if (open) window.addEventListener("mousedown", handle);
    return () => window.removeEventListener("mousedown", handle);
  }, [open, onToggle]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          "flex h-[34px] items-center gap-1.5 rounded-[9px] border px-3 text-[13px] font-medium transition-colors",
          active
            ? "border-[#173F38] bg-[#DCE9E6] text-[#173F38]"
            : "border-[#C8CAC5] bg-white text-[#141716] hover:border-[#173F38]"
        )}
      >
        {label} <ChevronDown className={cn("h-3 w-3 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="absolute left-0 top-[calc(100%+8px)] z-50 w-56 rounded-[10px] border border-[#DDDCD7] bg-white p-2 shadow-[0_4px_20px_rgba(23,63,56,0.08)]">
          <div className="max-h-52 overflow-y-auto py-1">{children}</div>
        </div>
      )}
    </div>
  );
}

function CheckboxItem({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-[13px] text-[#141716] hover:bg-[#F8F7F3]">
      <input type="checkbox" checked={checked} onChange={onChange} className="h-3.5 w-3.5 accent-[#173F38]" />
      {label}
    </label>
  );
}

function RadioItem({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-[13px] text-[#141716] hover:bg-[#F8F7F3]">
      <input type="radio" checked={checked} onChange={onChange} name={label} className="h-3.5 w-3.5 accent-[#173F38]" />
      {label}
    </label>
  );
}

function ToggleButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex h-[34px] items-center rounded-[9px] border px-3 text-[13px] font-medium transition-colors",
        active
          ? "border-[#173F38] bg-[#DCE9E6] text-[#173F38]"
          : "border-[#C8CAC5] bg-white text-[#141716] hover:border-[#173F38]"
      )}
    >
      {label}
    </button>
  );
}

function MobileFilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-[#E9E4DA] py-4 last:border-b-0">
      <h4 className="mb-2 text-[14px] font-semibold text-[#141716]">{title}</h4>
      <div className="space-y-1">{children}</div>
    </div>
  );
}

function MobileDrawer({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto rounded-t-[20px] bg-white p-5 shadow-[0_-4px_24px_rgba(0,0,0,0.1)]">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-[16px] font-semibold text-[#141716]">Filters</h3>
          <button type="button" onClick={onClose} className="rounded p-1 text-[#68645C] hover:bg-[#F8F7F3]">
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
