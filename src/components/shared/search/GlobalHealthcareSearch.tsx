"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Stethoscope, Building2, FlaskConical, Shapes, ArrowRight, Heart, Droplet, ShoppingBag } from "lucide-react";
import Avatar from "@/components/shared/Avatar";
import { searchDatabase, type AppSearchResult } from "@/lib/app-search";

const groupOrder = ["Providers", "Facilities", "Medical Categories", "Veterinary", "Pet Care", "Blood Bank"] as const;
const kindIcons = {
  doctor: Stethoscope,
  hospital: Building2,
  lab: FlaskConical,
  "registered-provider": Stethoscope,
  "medical-category": Shapes,
  veterinarian: Heart,
  "pet-care": ShoppingBag,
  "blood-bank": Droplet,
  pharmacy: ShoppingBag,
  ambulance: Building2,
};

export default function GlobalHealthcareSearch() {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [results, setResults] = useState<AppSearchResult[]>([]);
  useEffect(() => { const timer = window.setTimeout(() => { if (query.trim().length < 2) { setResults([]); return; } searchDatabase(query).then(items => setResults(items.slice(0, 12))); }, 180); return () => window.clearTimeout(timer); }, [query]);
  const visible = useMemo(() => groupOrder.flatMap((group) => results.filter((result) => result.group === group).slice(0, 4)), [results]);

  useEffect(() => {
    const onPointer = (event: PointerEvent) => { if (!rootRef.current?.contains(event.target as Node)) setOpen(false); };
    const onShortcut = (event: KeyboardEvent) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); inputRef.current?.focus(); } };
    document.addEventListener("pointerdown", onPointer); window.addEventListener("keydown", onShortcut);
    return () => { document.removeEventListener("pointerdown", onPointer); window.removeEventListener("keydown", onShortcut); };
  }, []);

  const navigate = (result: AppSearchResult) => { if (result.href) router.push(result.href); setOpen(false); };
  const submit = () => { const value = query.trim(); if (active >= 0 && visible[active]) navigate(visible[active]); else router.push(`/search${value ? `?q=${encodeURIComponent(value)}` : ""}`); setOpen(false); };

  return <div ref={rootRef} className="relative">
    <form role="search" onSubmit={(event) => { event.preventDefault(); submit(); }} className="relative">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-[17px] w-[17px] -translate-y-1/2 text-[#68645C]" />
      <input ref={inputRef} value={query} onChange={(event) => { setQuery(event.target.value); setOpen(true); setActive(-1); }} onFocus={() => query.trim().length >= 2 && setOpen(true)} onKeyDown={(event) => { if (event.key === "ArrowDown") { event.preventDefault(); setActive((value) => Math.min(value + 1, visible.length - 1)); } else if (event.key === "ArrowUp") { event.preventDefault(); setActive((value) => Math.max(value - 1, 0)); } else if (event.key === "Escape") setOpen(false); }} role="combobox" aria-autocomplete="list" aria-expanded={open} aria-controls="global-healthcare-results" aria-activedescendant={active >= 0 ? `healthcare-result-${active}` : undefined} placeholder="Search doctors, hospitals, labs..." className="h-[42px] w-full rounded-[10px] border border-[#C8CAC5] bg-[#FAF9F6] pl-10 pr-[76px] text-[13px] text-[#141716] outline-none transition-all placeholder:text-[#68645C] focus:border-[#173F38] focus:bg-white focus:ring-2 focus:ring-[#DCE9E6]" />
      <span className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded bg-[#E9E4DA] px-1.5 py-1 text-[9px] font-semibold text-[#68645C] lg:block">⌘ K</span>
    </form>
    {open && query.trim().length >= 2 && <div id="global-healthcare-results" role="listbox" className="absolute left-0 right-0 top-full z-[80] mt-2 max-h-[min(560px,70vh)] overflow-y-auto rounded-[14px] border border-[#DDDCD7] bg-white p-2 shadow-[0_18px_50px_rgba(23,63,56,0.16)]">
      {visible.length ? groupOrder.map((group) => { const grouped = visible.filter((result) => result.group === group); if (!grouped.length) return null; return <div key={group} className="mb-2 last:mb-0"><p className="px-2 pb-1 pt-2 text-[9px] font-bold uppercase tracking-[0.14em] text-[#8A8780]">{group}</p>{grouped.map((result) => { const index = visible.indexOf(result); const Icon = kindIcons[result.kind]; return <button id={`healthcare-result-${index}`} role="option" aria-selected={index === active} key={`${result.kind}-${result.id}`} type="button" onMouseEnter={() => setActive(index)} onClick={() => navigate(result)} className={`flex w-full items-center gap-3 rounded-[10px] px-2 py-2 text-left transition-colors ${index === active ? "bg-[#F0F5F3]" : "hover:bg-[#FAF9F6]"}`}>
          {result.image ? <Avatar src={result.image} name={result.name} size="sm" className="rounded-[8px]" /> : <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#DCE9E6] text-[#173F38]"><Icon className="h-4 w-4" /></span>}
          <span className="min-w-0 flex-1"><span className="block truncate text-[12px] font-semibold text-[#141716]">{result.name}</span><span className="mt-0.5 block truncate text-[10px] text-[#68645C]">{result.description}</span></span><ArrowRight className="h-3.5 w-3.5 text-[#8A8780]" />
        </button>; })}</div>; }) : <div className="px-4 py-7 text-center"><p className="text-[12px] font-semibold text-[#141716]">No matching healthcare services found.</p><button type="button" onClick={() => router.push("/patient/doctors")} className="mt-2 text-[11px] font-semibold text-[#173F38] hover:underline">Browse all categories</button></div>}
      {visible.length > 0 && <button type="button" onClick={submit} className="mt-1 flex w-full items-center justify-center gap-2 rounded-[9px] border-t border-[#EFEDE7] py-2.5 text-[11px] font-semibold text-[#173F38] hover:bg-[#FAF9F6]">View all results <ArrowRight className="h-3.5 w-3.5" /></button>}
    </div>}
  </div>;
}
