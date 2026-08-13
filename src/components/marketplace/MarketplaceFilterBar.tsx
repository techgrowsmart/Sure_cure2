"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type FilterOption = { id: string; label: string };
export type FilterField = {
  key: string;
  label: string;
  type: "multi" | "single" | "toggle";
  options?: FilterOption[];
};

export type MarketplaceFiltersState = Record<string, string[] | string | boolean>;

function defaultFor(type: FilterField["type"]) {
  return type === "multi" ? [] : type === "single" ? "" : false;
}

export default function MarketplaceFilterBar({
  fields,
  filters,
  onChange,
}: {
  fields: FilterField[];
  filters: MarketplaceFiltersState;
  onChange: (next: MarketplaceFiltersState) => void;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const update = <K extends string>(key: K, value: MarketplaceFiltersState[K]) => {
    onChange({ ...filters, [key]: value });
  };

  const toggleMulti = (key: string, id: string) => {
    const current = (filters[key] as string[]) ?? [];
    const set = new Set(current);
    if (set.has(id)) set.delete(id);
    else set.add(id);
    update(key, Array.from(set));
  };

  const setSingle = (key: string, id: string) => update(key, id);
  const toggleBoolean = (key: string) => update(key, !filters[key]);
  const clearAll = () => {
    const next: MarketplaceFiltersState = {};
    fields.forEach((f) => (next[f.key] = defaultFor(f.type)));
    onChange(next);
  };

  const chips: { label: string; onRemove: () => void }[] = [];
  let selectedCount = 0;

  fields.forEach((field) => {
    const value = filters[field.key];
    if (field.type === "multi" && Array.isArray(value)) {
      value.forEach((id) => {
        const option = field.options?.find((o) => o.id === id);
        if (option) {
          chips.push({ label: option.label, onRemove: () => toggleMulti(field.key, id) });
        }
      });
      selectedCount += value.length;
    } else if (field.type === "single" && typeof value === "string" && value) {
      const option = field.options?.find((o) => o.id === value);
      if (option) {
        chips.push({ label: option.label, onRemove: () => setSingle(field.key, "") });
      }
      selectedCount += 1;
    } else if (field.type === "toggle" && value) {
      chips.push({ label: field.label, onRemove: () => toggleBoolean(field.key) });
      selectedCount += 1;
    }
  });

  const hasSelection = selectedCount > 0;

  return (
    <div className="relative">
      <div className="flex flex-wrap items-center gap-2">
        <div className="hidden md:flex md:flex-wrap md:items-center md:gap-2">
          {fields.map((field) =>
            field.type === "toggle" ? (
              <ToggleButton
                key={field.key}
                label={field.label}
                active={!!filters[field.key]}
                onClick={() => toggleBoolean(field.key)}
              />
            ) : (
              <FilterDropdown
                key={field.key}
                label={field.label}
                active={
                  field.type === "multi"
                    ? ((filters[field.key] as string[]) ?? []).length > 0
                    : !!filters[field.key]
                }
                open={open === field.key}
                onToggle={() => setOpen(open === field.key ? null : field.key)}
              >
                {field.type === "multi"
                  ? field.options?.map((o) => (
                      <CheckboxItem
                        key={o.id}
                        label={o.label}
                        checked={((filters[field.key] as string[]) ?? []).includes(o.id)}
                        onChange={() => toggleMulti(field.key, o.id)}
                      />
                    ))
                  : field.options?.map((o) => (
                      <RadioItem
                        key={o.id}
                        label={o.label}
                        checked={(filters[field.key] as string) === o.id}
                        onChange={() => setSingle(field.key, o.id)}
                      />
                    ))}
              </FilterDropdown>
            )
          )}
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
          {fields.map((field) => (
            <MobileFilterSection key={field.key} title={field.label}>
              {field.type === "toggle" ? (
                <CheckboxItem
                  label={field.label}
                  checked={!!filters[field.key]}
                  onChange={() => toggleBoolean(field.key)}
                />
              ) : field.type === "multi" ? (
                field.options?.map((o) => (
                  <CheckboxItem
                    key={o.id}
                    label={o.label}
                    checked={((filters[field.key] as string[]) ?? []).includes(o.id)}
                    onChange={() => toggleMulti(field.key, o.id)}
                  />
                ))
              ) : (
                field.options?.map((o) => (
                  <RadioItem
                    key={o.id}
                    label={o.label}
                    checked={(filters[field.key] as string) === o.id}
                    onChange={() => setSingle(field.key, o.id)}
                  />
                ))
              )}
            </MobileFilterSection>
          ))}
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
              Apply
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
