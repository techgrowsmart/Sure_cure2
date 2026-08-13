"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight, Sprout, X } from "lucide-react";
import type { UserRole } from "@/types";
import Avatar from "@/components/shared/Avatar";
import { getThoughtFeed } from "@/services/thoughts/social";
import { cn } from "@/lib/utils";
import type { ThoughtAuthor, ThoughtPost } from "@/types/thoughts";

type FeedTab = "for-you" | "following";
const COLLAPSE_KEY = "surecure_health_thoughts_collapsed";

function useRailFeed(tab: FeedTab) {
  const [thoughts, setThoughts] = useState<ThoughtPost[]>([]);
  const [authors, setAuthors] = useState<ThoughtAuthor[]>([]);
  useEffect(() => {
    getThoughtFeed({ view: tab, limit: 7 }).then((res) => { setThoughts(res.posts); setAuthors(res.authors); }).catch(() => setThoughts([]));
  }, [tab]);
  return { thoughts, authors };
}

function RailFeed({ tab }: { tab: FeedTab }) {
  const { thoughts, authors } = useRailFeed(tab);
  if (!thoughts.length) return <div className="rounded-[10px] border border-[#DDDCD7] bg-[#FAF9F6] p-5 text-center"><Sprout className="mx-auto h-5 w-5 text-[#173F38]" /><p className="mt-3 text-[12px] font-semibold text-[#141716]">Your following feed is quiet</p><p className="mt-1 text-[11px] leading-5 text-[#68645C]">Follow an author or save a provider to see their Thoughts here.</p></div>;
  return <div className="space-y-4">{thoughts.map(thought => { const author = authors.find(item => item.id === thought.authorId); if (!author) return null; return <article key={thought.id} className="border-b border-[#E9E4DA] pb-4"><div className="flex items-center gap-2"><Avatar src={author.image} name={author.name} size="xs" /><div className="min-w-0"><Link href={author.profileHref} className="block truncate text-[11px] font-semibold text-[#141716]">{author.name}</Link><p className="truncate text-[9px] text-[#77736C]">{author.credential}</p></div></div><Link href={`/health-thoughts/${thought.id}`} className="mt-2.5 block"><h3 className="line-clamp-2 text-[12px] font-semibold leading-4 text-[#141716]">{thought.title}</h3><p className="mt-1 line-clamp-2 text-[10px] leading-4 text-[#68645C]">{thought.excerpt}</p></Link></article>; })}</div>;
}

function RailSurface({ role, onClose }: { role: UserRole; onClose?: () => void }) {
  const [tab, setTab] = useState<FeedTab>("for-you");
  return <div className="flex h-full min-h-0 flex-col bg-[#FAF9F6]"><div className="border-b border-[#DDDCD7] bg-[#FAF9F6] px-5 pb-4 pt-5"><div className="flex items-center justify-between"><div className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-[#DCE9E6]"><Sprout className="h-4 w-4 text-[#173F38]" /></span><div><h2 className="text-[15px] font-semibold text-[#141716]">Thoughts</h2><p className="text-[9px] uppercase tracking-[0.14em] text-[#8A8780]">Curated for your workspace</p></div></div><div className="flex items-center gap-2"><Link href="/health-thoughts" className="text-[10px] font-medium text-[#57544E] hover:text-[#173F38]">View All</Link>{onClose && <button type="button" onClick={onClose} aria-label="Close Thoughts" className="ml-1 rounded p-1 text-[#57544E] hover:bg-[#E9E4DA]"><X className="h-4 w-4" /></button>}</div></div><div className="mt-4 grid grid-cols-2 rounded-[9px] bg-[#E9E4DA] p-1" role="tablist"><button type="button" role="tab" aria-selected={tab === "for-you"} onClick={() => setTab("for-you")} className={cn("rounded-[7px] px-3 py-1.5 text-[11px] font-medium transition-all duration-150", tab === "for-you" ? "bg-white text-[#173F38] shadow-sm" : "text-[#68645C]")}>For You</button><button type="button" role="tab" aria-selected={tab === "following"} onClick={() => setTab("following")} className={cn("rounded-[7px] px-3 py-1.5 text-[11px] font-medium transition-all duration-150", tab === "following" ? "bg-white text-[#173F38] shadow-sm" : "text-[#68645C]")}>Following</button></div></div><div className="health-thoughts-scroll min-h-0 flex-1 overflow-y-auto px-5 py-5"><RailFeed tab={tab} /></div></div>;
}

export default function HealthThoughtsRail({ role }: { role: UserRole }) {
  const pathname = usePathname(); const [drawerOpen, setDrawerOpen] = useState(false); const [collapsed, setCollapsed] = useState(false);
  useEffect(() => { queueMicrotask(() => setCollapsed(localStorage.getItem(COLLAPSE_KEY) === "true")); }, []);
  useEffect(() => { queueMicrotask(() => setDrawerOpen(false)); }, [pathname]);
  const setDesktopCollapsed = (value: boolean) => { setCollapsed(value); localStorage.setItem(COLLAPSE_KEY, String(value)); };
  return <>{collapsed ? <aside className="sticky top-[var(--app-header-height)] hidden h-[calc(100dvh-var(--app-header-height))] w-12 shrink-0 self-start border-l border-[#DDDCD7] bg-[#FAF9F6] xl:flex xl:flex-col xl:items-center"><button type="button" onClick={() => setDesktopCollapsed(false)} aria-label="Expand Thoughts" className="mt-4 flex flex-col items-center gap-3 text-[#173F38]"><ChevronLeft className="h-4 w-4" /><Sprout className="h-5 w-5" /><span className="[writing-mode:vertical-rl] text-[10px] font-semibold uppercase tracking-[0.12em]">Thoughts</span></button></aside> : <aside className="relative sticky top-[var(--app-header-height)] hidden h-[calc(100dvh-var(--app-header-height))] w-[var(--health-thoughts-width)] shrink-0 self-start border-l border-[#DDDCD7] xl:block"><button type="button" onClick={() => setDesktopCollapsed(true)} aria-label="Collapse Thoughts" className="absolute left-1 top-6 z-10 rounded p-1 text-[#8A8780] hover:bg-[#E9E4DA] hover:text-[#173F38]"><ChevronRight className="h-3.5 w-3.5" /></button><RailSurface role={role} /></aside>}<button type="button" onClick={() => setDrawerOpen(true)} className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-[#173F38] bg-[#173F38] px-4 py-3 text-[12px] font-semibold text-white shadow-lg xl:hidden"><Sprout className="h-4 w-4" />Thoughts</button>{drawerOpen && <div className="fixed inset-0 z-[80] xl:hidden"><button type="button" aria-label="Close Thoughts" onClick={() => setDrawerOpen(false)} className="absolute inset-0 bg-[#0B3029]/25" /><aside className="absolute inset-y-0 right-0 w-full max-w-[390px] border-l border-[#DDDCD7] shadow-2xl"><RailSurface role={role} onClose={() => setDrawerOpen(false)} /></aside></div>}</>;
}
