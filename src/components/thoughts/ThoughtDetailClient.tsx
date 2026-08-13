"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ThoughtPostCard from "./ThoughtPostCard";
import { getSession } from "@/lib/prototype-auth";
import type { ThoughtAuthor, ThoughtPost } from "@/types/thoughts";

export default function ThoughtDetailClient({ thoughtId }: { thoughtId: string }) {
  const [post, setPost] = useState<ThoughtPost | null>(null);
  const [related, setRelated] = useState<ThoughtPost[]>([]);
  const [authors, setAuthors] = useState<ThoughtAuthor[]>([]);
  const [saved, setSaved] = useState(false);
  const [following, setFollowing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(0);
  const userName = getSession()?.name ?? "SureCure member";

  useEffect(() => {
    const userId = getSession()?.email;
    fetch(`/api/thoughts/${thoughtId}${userId ? `?userId=${encodeURIComponent(userId)}` : ""}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { post: ThoughtPost; related: ThoughtPost[]; authors: ThoughtAuthor[]; saved: boolean; following: boolean }) => {
        setPost(data.post);
        setRelated(data.related);
        setAuthors(data.authors);
        setSaved(data.saved);
        setFollowing(data.following);
      })
      .catch(() => setPost(null))
      .finally(() => setLoading(false));
  }, [thoughtId, refresh]);

  if (loading) return <main className="min-h-screen bg-[#F5F4F0] px-3 py-5"><div className="mx-auto max-w-[800px] text-center text-[13px]">Loading…</div></main>;
  if (!post) return <main className="min-h-screen bg-[#F5F4F0] px-3 py-5"><div className="mx-auto max-w-[800px] text-center text-[13px]">Thought not found.</div></main>;

  const isFollowing = following;

  return <main className="min-h-screen bg-[#F5F4F0] px-3 py-5"><div className="mx-auto max-w-[800px]"><div className="mb-4 flex items-center justify-between"><Link href="/health-thoughts" className="flex items-center gap-2 text-[11px] font-semibold text-[#315D54]"><ArrowLeft className="h-4 w-4" />Thoughts</Link><span className="text-[14px] font-semibold text-[#173F38]">Thoughts</span></div><ThoughtPostCard post={{ ...post, excerpt: post.body }} saved={saved} following={isFollowing} selectedPulse={post.selectedPulse} currentUser={userName} onChange={() => setRefresh((v) => v + 1)} />{related.length > 0 && <section className="mt-7"><h2 className="mb-3 text-[15px] font-semibold">Related Thoughts</h2><div className="space-y-4">{related.map((item) => { const a = authors.find((x) => x.id === item.authorId); return <ThoughtPostCard key={item.id} post={item} saved={false} following={a ? isFollowing && a.id === item.authorId : false} selectedPulse={item.selectedPulse} currentUser={userName} onChange={() => setRefresh((v) => v + 1)} />; })}</div></section>}</div></main>;
}
