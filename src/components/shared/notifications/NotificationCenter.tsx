"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Bell, CalendarClock, CheckCheck, FileText, LoaderCircle, MessageSquare, RefreshCw, Siren } from "lucide-react";
import { useRouter } from "next/navigation";
import type { UserRole } from "@/types";
import type { AppNotification } from "@/lib/notifications/types";
import IconButton from "@/components/shared/IconButton";
import { cn } from "@/lib/utils";

const icons = { appointment: CalendarClock, report: FileText, emergency: Siren, message: MessageSquare, system: Bell };

function relativeTime(value: string) {
  const minutes = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 60_000));
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  return hours < 24 ? `${hours}h ago` : `${Math.floor(hours / 24)}d ago`;
}

export default function NotificationCenter({ role }: { role: UserRole }) {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<AppNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const unread = items.filter((item) => !item.readAt).length;

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/notifications?role=${encodeURIComponent(role)}`, { cache: "no-store" });
      if (!response.ok) throw new Error("Unable to load notifications");
      const payload = await response.json() as { notifications: AppNotification[] };
      setItems(payload.notifications);
    } finally { setLoading(false); }
  }, [role]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => void load());
    return () => window.cancelAnimationFrame(frame);
  }, [load]);
  useEffect(() => {
    const close = (event: PointerEvent) => { if (!rootRef.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  const openItem = async (item: AppNotification) => {
    if (!item.readAt) {
      const response = await fetch(`/api/notifications/${encodeURIComponent(item.id)}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ role }) });
      if (response.ok) setItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, readAt: new Date().toISOString() } : entry));
    }
    setOpen(false);
    if (item.href) router.push(item.href);
  };

  const readAll = async () => {
    const response = await fetch("/api/notifications", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ role, action: "read-all" }) });
    if (response.ok) setItems((current) => current.map((item) => ({ ...item, readAt: item.readAt ?? new Date().toISOString() })));
  };

  return <div ref={rootRef} className="relative">
    <IconButton variant="ghost" size="md" aria-label="Open notifications" aria-expanded={open} onClick={() => setOpen((value) => !value)} className="relative">
      <Bell className="h-[18px] w-[18px]" />
      {unread > 0 && <span className="absolute -right-0.5 -top-0.5 flex min-h-4 min-w-4 items-center justify-center rounded-full border-2 border-white bg-[#C93635] px-1 text-[9px] font-bold leading-none text-white">{unread > 9 ? "9+" : unread}</span>}
    </IconButton>
    {open && <section className="absolute right-0 top-full z-[70] mt-2 w-[min(380px,calc(100vw-24px))] overflow-hidden rounded-[16px] border border-[#D8D5CD] bg-white shadow-[0_18px_55px_rgba(23,63,56,0.16)]" aria-label="Notifications panel">
      <header className="flex items-center justify-between border-b border-[#ECE9E2] px-4 py-3"><div><h2 className="text-[14px] font-semibold text-[#141716]">Notifications</h2><p className="mt-0.5 text-[10px] text-[#68645C]">{unread ? `${unread} unread` : "You’re all caught up"}</p></div><div className="flex items-center gap-1"><button type="button" onClick={() => void load()} aria-label="Refresh notifications" className="rounded-[8px] p-2 text-[#68645C] hover:bg-[#F7F6F1]"><RefreshCw className={cn("h-3.5 w-3.5", loading && "animate-spin")} /></button>{unread > 0 && <button type="button" onClick={() => void readAll()} className="inline-flex items-center gap-1 rounded-[8px] px-2 py-1.5 text-[10px] font-semibold text-[#173F38] hover:bg-[#EEF5F3]"><CheckCheck className="h-3.5 w-3.5" /> Mark all read</button>}</div></header>
      <div className="scrollbar-none max-h-[min(440px,calc(100dvh-100px))] overflow-y-auto">{loading && !items.length ? <div className="flex items-center justify-center gap-2 px-4 py-10 text-[12px] text-[#68645C]"><LoaderCircle className="h-4 w-4 animate-spin" /> Loading notifications…</div> : items.length ? items.map((item) => { const Icon = icons[item.kind]; return <button key={item.id} type="button" onClick={() => void openItem(item)} className={cn("flex w-full gap-3 border-b border-[#F0EEE8] px-4 py-3.5 text-left last:border-0 hover:bg-[#F8F7F3]", !item.readAt && "bg-[#F3F8F6]")}><span className={cn("mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px]", item.kind === "emergency" ? "bg-[#FCE9E7] text-[#B52E2D]" : "bg-[#E4EFEC] text-[#173F38]")}><Icon className="h-4 w-4" /></span><span className="min-w-0 flex-1"><span className="flex items-start justify-between gap-3"><span className="text-[12px] font-semibold text-[#141716]">{item.title}</span>{!item.readAt && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#C93635]" />}</span><span className="mt-1 block text-[11px] leading-[1.5] text-[#68645C]">{item.message}</span><span className="mt-1.5 block text-[9px] font-medium uppercase tracking-[0.08em] text-[#928E86]">{relativeTime(item.createdAt)}</span></span></button>; }) : <div className="px-5 py-10 text-center"><Bell className="mx-auto h-6 w-6 text-[#AAA69E]" /><p className="mt-3 text-[12px] font-medium text-[#57544E]">No notifications yet</p></div>}</div>
    </section>}
  </div>;
}
