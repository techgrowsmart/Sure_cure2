"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BadgeCheck, Bookmark, Copy, MessageCircle, Send, Share2, Trash2, Waves } from "lucide-react";
import Avatar from "@/components/shared/Avatar";
import ThoughtImage from "@/components/shared/health-thoughts/ThoughtImage";
import { cn } from "@/lib/utils";
import {
  createThoughtComment, deleteOwnThoughtComment, followThoughtAuthor, getThoughtComments,
  getThoughtPulseSummary, removeThoughtPulse, saveThought, setThoughtPulse,
  unfollowThoughtAuthor, unsaveThought,
} from "@/services/thoughts/social";
import type { ThoughtComment, ThoughtPost, ThoughtPulse } from "@/types/thoughts";
import PulseIcon, { pulseMeta } from "./PulseIcon";

const pulseTypes = Object.keys(pulseMeta) as ThoughtPulse[];

export default function ThoughtPostCard({ post, saved, following, selectedPulse: initialPulse, currentUser, onChange }: { post: ThoughtPost; saved: boolean; following: boolean; selectedPulse?: ThoughtPulse; currentUser: string; onChange: () => void }) {
  const author = post.author;
  const [pulsePanelOpen, setPulsePanelOpen] = useState(false);
  const [breakdownOpen, setBreakdownOpen] = useState(false);
  const [discussOpen, setDiscussOpen] = useState(false);
  const [passAlongOpen, setPassAlongOpen] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<ThoughtComment[]>([]);
  const [isFollowing, setIsFollowing] = useState(following);
  const [isSaved, setIsSaved] = useState(saved);
  const [selectedPulse, setSelectedPulse] = useState(initialPulse);
  const [counts, setCounts] = useState(post.pulseCounts);
  const [busy, setBusy] = useState(false);
  const pulseButton = useRef<HTMLButtonElement>(null);
  const summary = getThoughtPulseSummary({ ...post, pulseCounts: counts } as ThoughtPost);

  useEffect(() => { queueMicrotask(() => setCanNativeShare(typeof navigator.share === "function")); }, []);
  useEffect(() => { if (discussOpen) getThoughtComments(post.id).then(setComments).catch(() => setComments([])); }, [discussOpen, post.id]);

  const thoughtUrl = () => `${window.location.origin}/health-thoughts/${post.id}`;

  const copyLink = async () => {
    await navigator.clipboard.writeText(thoughtUrl());
    setPassAlongOpen(false);
    window.dispatchEvent(new CustomEvent("surecure:feedback", { detail: "Thought link copied" }));
  };
  const shareExternally = async () => {
    if (!navigator.share) return;
    await navigator.share({ title: post.title ?? "Thought", text: post.excerpt, url: thoughtUrl() });
    setPassAlongOpen(false);
  };

  const togglePulse = async (pulse: ThoughtPulse) => {
    if (busy) return;
    setBusy(true);
    try {
      if (selectedPulse === pulse) {
        await removeThoughtPulse(post.id);
        setSelectedPulse(undefined);
        setCounts(c => ({ ...c, [pulse]: c[pulse] - 1 }));
      } else {
        const previous = selectedPulse;
        const result = await setThoughtPulse(post.id, pulse);
        setSelectedPulse(pulse);
        setCounts(result.counts);
        if (previous) setCounts(c => ({ ...result.counts, [previous]: result.counts[previous] - 1, [pulse]: result.counts[pulse] + 1 }));
      }
      onChange();
    } finally { setBusy(false); setPulsePanelOpen(false); pulseButton.current?.focus(); }
  };

  const toggleKeep = async () => {
    if (busy) return;
    setBusy(true);
    try {
      if (isSaved) { await unsaveThought(post.id); setIsSaved(false); }
      else { await saveThought(post.id); setIsSaved(true); }
      onChange();
    } finally { setBusy(false); }
  };

  const toggleFollow = async () => {
    if (!author || busy) return;
    setBusy(true);
    try {
      if (isFollowing) { await unfollowThoughtAuthor(author.id); setIsFollowing(false); }
      else { await followThoughtAuthor(author.id); setIsFollowing(true); }
      onChange();
    } finally { setBusy(false); }
  };

  const submitComment = async () => {
    if (!comment.trim() || busy) return;
    setBusy(true);
    try {
      const { comment: created } = await createThoughtComment(post.id, comment);
      setComments(prev => [...prev, created]);
      setComment("");
      onChange();
    } finally { setBusy(false); }
  };

  const removeComment = async (id: string) => {
    if (busy) return;
    setBusy(true);
    try { await deleteOwnThoughtComment(id); setComments(prev => prev.filter(c => c.id !== id)); onChange(); } finally { setBusy(false); }
  };

  if (!author) return null;

  return <article className="overflow-visible rounded-[20px] border border-[#E3E0D8] bg-white shadow-[0_3px_18px_rgba(23,63,56,0.055)]">
    <div className="p-4 sm:p-5">
      <div className="flex items-center gap-3"><Link href={author.profileHref} aria-label={`Open ${author.name} profile`}><Avatar src={author.image} name={author.name} size="md" /></Link><div className="min-w-0 flex-1"><Link href={author.profileHref} className="flex w-fit items-center gap-1 text-[14px] font-semibold text-[#141716] hover:text-[#173F38]">{author.name}{author.verified && <BadgeCheck className="h-4 w-4 text-[#286C63]" />}</Link><p className="truncate text-[11px] text-[#6E6A63]">{author.credential} · {new Date(post.publishedAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</p></div><button type="button" disabled={busy} onClick={toggleFollow} className={cn("h-8 rounded-full px-3 text-[11px] font-semibold", isFollowing ? "bg-[#EDF3F1] text-[#315D54]" : "border border-[#9BB6B0] text-[#173F38]")}>{isFollowing ? "Following" : "Follow"}</button></div>
      {post.title && <Link href={`/health-thoughts/${post.id}`} className="mt-4 block text-[17px] font-semibold leading-6 text-[#181A19] hover:text-[#173F38]">{post.title}</Link>}
      <p className="mt-2 whitespace-pre-line text-[13px] leading-[1.65] text-[#454743]">{post.excerpt}</p>
      {post.media?.[0] && <Link href={`/health-thoughts/${post.id}`} className="relative mt-4 block aspect-[16/8.6] overflow-hidden rounded-[15px] bg-[#ECEAE5]"><ThoughtImage src={post.media[0].url} alt={post.media[0].alt} /></Link>}
      <div className="mt-3 flex flex-wrap gap-1.5">{post.topicIds.map(topic => <span key={topic} className="rounded-full bg-[#F0F5F3] px-2.5 py-1 text-[10px] font-medium text-[#315D54]">{topic.replace(/-/g, " ")}</span>)}</div>
      <div className="relative mt-3 flex items-center justify-between text-[11px] text-[#77736C]"><button type="button" onClick={() => setBreakdownOpen(open => !open)} aria-expanded={breakdownOpen} className="hover:text-[#173F38]">{summary.total} Pulses</button><button type="button" onClick={() => setDiscussOpen(open => !open)} className="hover:text-[#173F38]">{post.commentCount + comments.length} discussions</button>{breakdownOpen && <div className="absolute bottom-6 left-0 z-20 w-[210px] rounded-[13px] border border-[#DEDAD1] bg-white p-3 shadow-[0_10px_28px_rgba(20,35,31,.14)]"><p className="mb-2 text-[10px] font-semibold text-[#173F38]">Pulse breakdown</p>{pulseTypes.map(pulse => <div key={pulse} className="flex items-center justify-between py-1 text-[10px]"><span className="flex items-center gap-2" style={{ color: pulseMeta[pulse].color }}><PulseIcon pulse={pulse} className="h-3.5 w-3.5" />{pulseMeta[pulse].label}</span><span className="text-[#68645C]">{summary.counts[pulse]}</span></div>)}</div>}</div>
    </div>
    <div className="relative grid grid-cols-4 border-t border-[#ECE9E2] px-2 py-1.5">
      <div className="relative"><button ref={pulseButton} type="button" aria-haspopup="menu" aria-expanded={pulsePanelOpen} onClick={() => setPulsePanelOpen(open => !open)} className={cn("flex h-9 w-full items-center justify-center gap-1.5 rounded-[9px] text-[11px] font-semibold hover:bg-[#F4F6F4]", selectedPulse ? "text-[#173F38]" : "text-[#68645C]")}>{selectedPulse ? <PulseIcon pulse={selectedPulse} className="h-4 w-4 animate-[pulse_300ms_ease-out_1]" /> : <Waves className="h-4 w-4" />}{selectedPulse ? pulseMeta[selectedPulse].label : "Pulse"}</button>{pulsePanelOpen && <div role="menu" aria-label="Choose a Pulse" className="fixed inset-x-3 bottom-3 z-[80] grid grid-cols-5 rounded-[16px] border border-[#DEDAD1] bg-white p-2 shadow-[0_14px_38px_rgba(20,35,31,.18)] sm:absolute sm:inset-x-auto sm:bottom-[calc(100%+8px)] sm:left-0 sm:z-30 sm:flex sm:w-auto">{pulseTypes.map(pulse => <button key={pulse} role="menuitem" type="button" aria-label={`Pulse ${pulseMeta[pulse].label}: ${pulseMeta[pulse].meaning}`} onClick={() => togglePulse(pulse)} disabled={busy} className="flex min-w-0 flex-col items-center gap-1 rounded-[10px] px-1 py-2 text-[9px] font-semibold hover:bg-[#F7F6F2] sm:w-[64px]" style={{ color: pulseMeta[pulse].color }}><span className="flex h-7 w-7 items-center justify-center rounded-full" style={{ background: pulseMeta[pulse].surface }}><PulseIcon pulse={pulse} /></span><span className="truncate">{pulseMeta[pulse].label}</span></button>)}</div>}</div>
      <button type="button" onClick={() => setDiscussOpen(open => !open)} className="flex h-9 items-center justify-center gap-1.5 rounded-[9px] text-[11px] font-semibold text-[#68645C] hover:bg-[#F4F6F4]"><MessageCircle className="h-4 w-4" />Discuss</button>
      <div className="relative"><button type="button" onClick={() => setPassAlongOpen(open => !open)} aria-haspopup="menu" aria-expanded={passAlongOpen} className="flex h-9 w-full items-center justify-center gap-1.5 rounded-[9px] text-[11px] font-semibold text-[#68645C] hover:bg-[#F4F6F4]"><Share2 className="h-4 w-4" /><span className="hidden min-[440px]:inline">Pass Along</span><span className="min-[440px]:hidden">Pass</span></button>{passAlongOpen && <div role="menu" aria-label="Pass Along options" className="absolute bottom-[calc(100%+8px)] right-0 z-30 w-[180px] rounded-[13px] border border-[#DEDAD1] bg-white p-1.5 shadow-[0_12px_30px_rgba(20,35,31,.16)]"><button type="button" role="menuitem" onClick={() => void copyLink()} className="flex w-full items-center gap-2 rounded-[9px] px-3 py-2 text-[11px] font-medium text-[#454743] hover:bg-[#F5F4F0]"><Copy className="h-3.5 w-3.5" />Copy Link</button>{canNativeShare && <button type="button" role="menuitem" onClick={() => void shareExternally()} className="flex w-full items-center gap-2 rounded-[9px] px-3 py-2 text-[11px] font-medium text-[#454743] hover:bg-[#F5F4F0]"><Share2 className="h-3.5 w-3.5" />Share externally</button>}</div>}</div>
      <button type="button" disabled={busy} onClick={toggleKeep} className={cn("flex h-9 items-center justify-center gap-1.5 rounded-[9px] text-[11px] font-semibold hover:bg-[#F4F6F4]", isSaved ? "text-[#173F38]" : "text-[#68645C]")}><Bookmark className={cn("h-4 w-4", isSaved && "fill-current")} />{isSaved ? "Kept" : "Keep"}</button>
    </div>
    {discussOpen && <div className="border-t border-[#ECE9E2] bg-[#FBFAF7] p-4"><div className="flex gap-2"><input value={comment} onChange={event => setComment(event.target.value)} onKeyDown={event => { if (event.key === "Enter") submitComment(); }} aria-label="Join the discussion" placeholder="Add to the discussion…" className="h-9 min-w-0 flex-1 rounded-[9px] border border-[#D4D2CB] bg-white px-3 text-[12px] outline-none focus:border-[#62877F]" /><button type="button" onClick={submitComment} disabled={!comment.trim() || busy} aria-label="Post discussion" className="flex h-9 w-9 items-center justify-center rounded-[9px] bg-[#173F38] text-white disabled:opacity-40"><Send className="h-4 w-4" /></button></div>{comments.length > 0 && <div className="mt-3 space-y-2">{comments.map(item => <div key={item.id} className="rounded-[10px] bg-white px-3 py-2"><div className="flex items-center justify-between"><span className="text-[11px] font-semibold">{item.authorName}</span>{"own" in item && item.own && <button type="button" onClick={() => removeComment(item.id)} aria-label="Delete discussion" className="text-[#8A8780] hover:text-[#A33]"><Trash2 className="h-3.5 w-3.5" /></button>}</div><p className="mt-1 text-[12px] text-[#57544E]">{item.body}</p></div>)}</div>}</div>}
  </article>;
}
