"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BadgeCheck, Loader2, Search, Sprout } from "lucide-react";
import Avatar from "@/components/shared/Avatar";
import ThoughtsAdCard from "@/components/shared/health-thoughts/ThoughtsAdCard";
import ThoughtPostCard from "@/components/thoughts/ThoughtPostCard";
import ThoughtsSpotlightLane from "@/components/thoughts/ThoughtsSpotlightLane";
import { getSession } from "@/lib/prototype-auth";
import { cn } from "@/lib/utils";
import { followThoughtAuthor, getThoughtFeed, unfollowThoughtAuthor } from "@/services/thoughts/social";
import type { ThoughtAuthor, ThoughtPost } from "@/types/thoughts";
import type { UserRole } from "@/types";
import { THOUGHT_TOPICS } from "@/config/thought-topics";

type View = "for-you" | "following" | "saved";
const topics = [{ id: "all", label: "All" }, ...THOUGHT_TOPICS];
const PAGE_LIMIT = 20;

function useSession() {
  const session = getSession();
  return { role: session?.role, name: session?.name ?? "SureCure member" };
}

export default function ThoughtsPage() {
  const router = useRouter();
  const { role: initialRole, name: initialName } = useSession();
  const [role] = useState<UserRole | undefined>(initialRole);
  const [userName] = useState(initialName);
  const [view, setView] = useState<View>("for-you");
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [feed, setFeed] = useState<ThoughtPost[]>([]);
  const [authors, setAuthors] = useState<ThoughtAuthor[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [followingIds, setFollowingIds] = useState<string[]>([]);
  const [hasMore, setHasMore] = useState(false);
  const [refreshTick, setRefreshTick] = useState(0);

  useEffect(() => {
    const session = getSession();
    if (!session) { router.replace("/login"); }
  }, [router]);

  const load = useCallback(async ({ reset = false } = {}) => {
    if (!role) return;
    setLoading(true);
    try {
      const nextOffset = reset ? 0 : offset;
      const response = await getThoughtFeed({ view, topic, q: query, offset: nextOffset, limit: PAGE_LIMIT });
      setFeed((prev) => reset ? response.posts : [...prev, ...response.posts]);
      setAuthors(response.authors);
      setSavedIds(response.savedIds);
      setFollowingIds(response.followingIds);
      setHasMore(response.hasMore);
      setOffset(nextOffset + response.posts.length);
    } finally {
      setLoading(false);
    }
  }, [role, view, topic, query, offset]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOffset(0);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRefreshTick((v) => v + 1);
  }, [view, topic, query]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load({ reset: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshTick]);

  const trending = useMemo(() => Object.entries(feed.flatMap(post => post.topicIds).reduce<Record<string, number>>((counts, id) => ({ ...counts, [id]: (counts[id] ?? 0) + 1 }), {})).sort((a, b) => b[1] - a[1]).slice(0, 6), [feed]);

  if (!role) return null;

  return <main className="min-h-screen bg-[#F5F4F0]">
    <div className="mx-auto grid max-w-[1480px] grid-cols-1 gap-5 px-3 py-5 lg:grid-cols-[280px_minmax(0,780px)] lg:justify-center xl:grid-cols-[280px_minmax(0,820px)_280px] xl:gap-6">
      <aside className="hidden lg:block"><div className="sticky top-[78px] space-y-4"><ThoughtsAdCard placement="thoughts-left-rail" categoryTag={topic === "all" ? undefined : topic} /><div className="rounded-[17px] border border-[#E2DFD7] bg-white p-4"><h2 className="text-[12px] font-semibold text-[#141716]">Trending in Thoughts</h2><div className="mt-3 space-y-2.5">{trending.map(([id, count]) => <button key={id} type="button" onClick={() => { setTopic(id); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="flex w-full items-center justify-between text-left"><span className="text-[11px] font-medium capitalize text-[#315D54]">{id.replace(/-/g, " ")}</span><span className="text-[9px] text-[#8A8780]">{count} posts</span></button>)}</div></div><ThoughtsAdCard placement="thoughts-left-secondary" categoryTag={topic === "all" ? undefined : topic} /><MiniSpotlight authors={authors} /></div></aside>

      <section className="min-w-0"><h1 className="text-[24px] font-semibold tracking-[-0.04em] text-[#141716]">Thoughts</h1>
        <div className="mt-3 rounded-[17px] border border-[#E1DED6] bg-white p-3 shadow-[0_2px_12px_rgba(23,63,56,.035)]"><div className="flex flex-wrap items-center gap-2"><div role="tablist" className="flex rounded-[10px] bg-[#EFEEE9] p-1">{(["for-you", "following", "saved"] as View[]).map(item => <button key={item} type="button" role="tab" aria-selected={view === item} onClick={() => setView(item)} className={cn("h-8 rounded-[8px] px-3 text-[11px] font-semibold capitalize", view === item ? "bg-white text-[#173F38] shadow-sm" : "text-[#77736C]")}>{item === "saved" ? "Kept" : item.replace("-", " ")}</button>)}</div><label className="relative min-w-[210px] flex-1"><Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8A8780]" /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search Thoughts, people or topics..." className="h-9 w-full rounded-[9px] border border-[#D6D3CC] bg-[#FBFAF7] pl-9 pr-3 text-[11px] outline-none focus:border-[#6E928A]" /></label></div><div className="mt-3 flex gap-1.5 overflow-x-auto [scrollbar-width:none]">{topics.map(({ id, label }) => <button key={id} type="button" onClick={() => { setTopic(id); window.scrollTo({ top: 0, behavior: "smooth" }); }} className={cn("h-7 shrink-0 rounded-full px-2.5 text-[10px] font-medium", topic === id ? "bg-[#173F38] text-white" : "border border-[#DDDAD2] bg-[#FFFDF9] text-[#68645C]")}>{label}</button>)}</div></div>
        <div className="mt-4 space-y-4">{feed.map((post, index) => <div key={post.id} className="space-y-4"><ThoughtPostCard post={post} saved={savedIds.includes(post.id)} following={followingIds.includes(post.authorId)} selectedPulse={post.selectedPulse} currentUser={userName} onChange={() => setRefreshTick((v) => v + 1)} />{index === 1 && <ThoughtsSpotlightLane lane="doctor" direction="right" />}{index === 4 && <ThoughtsAdCard placement="thoughts-inline" categoryTag={topic === "all" ? undefined : topic} className="[&_.group>div:first-child]:aspect-[16/6]" />}{index === 6 && <ThoughtsSpotlightLane lane="vet" direction="left" />}{index === 8 && <ThoughtsSpotlightLane lane="hospital-lab" direction="right" />}{index === 10 && <ThoughtsSpotlightLane lane="blood-pharmacy" direction="left" />}</div>)}</div>
        {loading && <div className="py-6 text-center"><Loader2 className="mx-auto h-5 w-5 animate-spin text-[#68645C]" /></div>}
        {!loading && hasMore && <button type="button" onClick={() => load()} className="mt-4 w-full rounded-[14px] border border-[#D6D3CC] bg-white py-3 text-[12px] font-semibold text-[#173F38] hover:bg-[#F8F7F3]">Load more</button>}
        {!feed.length && !loading && <div className="mt-4 rounded-[17px] border border-[#E2DFD7] bg-white p-8 text-center"><Sprout className="mx-auto h-5 w-5 text-[#315D54]" /><p className="mt-3 text-[13px] font-semibold">No Thoughts in this view yet.</p><button type="button" onClick={() => { setView("for-you"); setTopic("all"); setQuery(""); }} className="mt-3 text-[11px] font-semibold text-[#173F38] hover:underline">Return to For You</button></div>}
      </section>

      <aside className="hidden xl:block"><div className="sticky top-[78px] space-y-4"><SuggestedAuthors authors={authors} following={followingIds} setFollowing={setFollowingIds} /><ThoughtsAdCard placement="thoughts-right-rail" categoryTag={topic === "all" ? undefined : topic} /><ThoughtsAdCard placement="thoughts-right-secondary" categoryTag={topic === "all" ? undefined : topic} /></div></aside>
    </div>
  </main>;
}

function SuggestedAuthors({ authors, following, setFollowing }: { authors: ThoughtAuthor[]; following: string[]; setFollowing: (next: string[]) => void }) { return <div className="rounded-[17px] border border-[#E2DFD7] bg-white p-4"><h2 className="text-[12px] font-semibold">People & Providers to Follow</h2><div className="mt-3 space-y-3">{authors.slice(0, 4).map(author => { const active = following.includes(author.id); return <div key={author.id} className="flex items-center gap-2"><Link href={author.profileHref}><Avatar src={author.image} name={author.name} size="xs" /></Link><div className="min-w-0 flex-1"><Link href={author.profileHref} className="flex items-center gap-1 truncate text-[10px] font-semibold">{author.name}{author.verified && <BadgeCheck className="h-3 w-3 text-[#286C63]" />}</Link><p className="truncate text-[9px] text-[#77736C]">{author.credential}</p></div><button type="button" onClick={async () => { try { if (active) await unfollowThoughtAuthor(author.id); else await followThoughtAuthor(author.id); setFollowing(active ? following.filter(id => id !== author.id) : [...following, author.id]); } catch { /* noop */ } }} className="text-[9px] font-semibold text-[#173F38]">{active ? "Following" : "Follow"}</button></div>; })}</div></div>; }
function MiniSpotlight({ authors }: { authors: ThoughtAuthor[] }) { const author = authors[1]; if (!author) return null; return <div className="rounded-[17px] border border-[#DCE5E1] bg-[#EFF6F3] p-4"><p className="text-[9px] font-semibold uppercase tracking-[.12em] text-[#688079]">SPOTLIGHT · Sponsored</p><div className="mt-3 flex items-center gap-2"><Avatar src={author.image} name={author.name} size="sm" /><div className="min-w-0"><p className="truncate text-[11px] font-semibold">{author.name}</p><p className="truncate text-[9px] text-[#68746F]">{author.credential}</p></div></div><Link href={author.profileHref} className="mt-3 inline-flex text-[10px] font-semibold text-[#173F38] hover:underline">View Profile</Link></div>; }
