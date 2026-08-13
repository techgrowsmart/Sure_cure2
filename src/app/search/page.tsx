"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, BadgeCheck, Building2, FlaskConical, MapPin, Search, Shapes, Stethoscope, UserRound, Heart, Droplet, ShoppingBag } from "lucide-react";
import Avatar from "@/components/shared/Avatar";
import SearchBar from "@/components/shared/SearchBar";
import { getDashboardPath, getSession } from "@/lib/prototype-auth";
import { searchDatabase, type AppSearchResult, type SearchKind } from "@/lib/app-search";
import { cn } from "@/lib/utils";

const filters: Array<{ value: "all" | SearchKind; label: string }> = [
  { value: "all", label: "All" },
  { value: "hospital", label: "Hospitals" },
  { value: "lab", label: "Labs" },
  { value: "doctor", label: "Doctors" },
  { value: "veterinarian", label: "Veterinary" },
  { value: "pet-care", label: "Pet Care" },
  { value: "blood-bank", label: "Blood Banks" },
  { value: "registered-provider", label: "Registered" },
];
const icons = {
  hospital: Building2,
  lab: FlaskConical,
  doctor: Stethoscope,
  "registered-provider": UserRound,
  "medical-category": Shapes,
  veterinarian: Heart,
  "pet-care": ShoppingBag,
  "blood-bank": Droplet,
  pharmacy: ShoppingBag,
  ambulance: Building2,
};

function SearchContent() {
  const params = useSearchParams();
  const query = params.get("q") ?? "";
  const [filter, setFilter] = useState<"all" | SearchKind>("all");
  const [results, setResults] = useState<AppSearchResult[]>([]);
  const [ready, setReady] = useState(false);
  const session = ready ? getSession() : null;
  useEffect(() => { const frame = requestAnimationFrame(() => setReady(true)); return () => cancelAnimationFrame(frame); }, []);
  useEffect(() => { const timer = window.setTimeout(() => { if (!ready || query.trim().length < 2) setResults([]); else void searchDatabase(query, filter).then(setResults); }, 180); return () => window.clearTimeout(timer); }, [query, filter, ready]);
  return <main className="min-h-screen bg-[#F8F7F3] px-5 py-8 md:px-10"><div className="mx-auto max-w-6xl">
    <Link href={session ? getDashboardPath(session.role) : "/login"} className="inline-flex items-center gap-2 text-[12px] font-medium text-[#57544E] hover:text-[#173F38]"><ArrowLeft className="h-4 w-4" />Back to workspace</Link>
    <div className="mt-8 grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]"><aside><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#173F38]">SureCure directory</p><h1 className="mt-3 text-[36px] font-semibold tracking-[-0.045em] text-[#141716]">Search care</h1><p className="mt-3 text-[13px] leading-6 text-[#57544E]">Search verified Siliguri facilities, specialists, services, and completed provider registrations.</p><div className="mt-7 space-y-1">{filters.map((item) => <button key={item.value} onClick={() => setFilter(item.value)} className={cn("w-full rounded-[9px] px-3 py-2.5 text-left text-[12px] font-medium", filter === item.value ? "bg-[#173F38] text-white" : "hover:bg-white")}>{item.label}</button>)}</div></aside>
      <section><SearchBar key={query} defaultValue={query} placeholder="Search hospital, lab, doctor, service or specialty…" className="h-12 bg-white" /><div className="mb-4 mt-5 flex items-center justify-between"><p className="text-[12px] text-[#68645C]"><strong className="text-[#141716]">{results.length}</strong> results{query && <> for “{query}”</>}</p><span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#173F38]"><BadgeCheck className="h-3.5 w-3.5" />Live local index</span></div>
        <div className="grid gap-3">{results.map((result) => { const Icon = icons[result.kind]; const content = <><Avatar src={result.image} name={result.name} size="md" className="rounded-[11px]" /><div className="min-w-0 flex-1"><div className="flex items-center gap-2"><h2 className="truncate text-[15px] font-semibold text-[#141716]">{result.name}</h2><span className="rounded-full bg-[#DCE9E6] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#173F38]">{result.kind.replace("-", " ")}</span></div><p className="mt-1 flex items-center gap-1.5 text-[12px] text-[#57544E]"><MapPin className="h-3.5 w-3.5 shrink-0" />{result.description}</p><p className="mt-2 text-[10px] uppercase tracking-wider text-[#8A8780]">{result.meta}</p></div><Icon className="h-5 w-5 text-[#173F38]" /></>; return result.href ? <Link key={`${result.kind}-${result.id}`} href={result.href} className="flex items-center gap-4 rounded-[14px] border border-[#DDDCD7] bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-[#173F38] hover:shadow-[0_10px_30px_rgba(23,63,56,0.08)]">{content}</Link> : <div key={`${result.kind}-${result.id}`} className="flex items-center gap-4 rounded-[14px] border border-[#DDDCD7] bg-white p-4">{content}</div>; })}</div>
        {!results.length && <div className="rounded-[14px] border border-[#DDDCD7] bg-white py-16 text-center"><Search className="mx-auto h-6 w-6 text-[#173F38]" /><h2 className="mt-3 text-[15px] font-semibold">No matching care found</h2><p className="mt-1 text-[12px] text-[#68645C]">Try a provider name, specialty, service, or locality.</p></div>}
      </section></div></div></main>;
}

export default function SearchPage() { return <Suspense><SearchContent /></Suspense>; }
