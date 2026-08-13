"use client";
import { Calendar, CheckCircle2, MessageSquare } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import { useMedicalRepOperations } from "@/lib/medical-representative/state";

export default function MedicalRepActivityPage() {
  const { visits, followUps } = useMedicalRepOperations();
  const activity = [
    ...visits.filter(item => item.status === "completed").map(item => ({ id: item.id, icon: CheckCircle2, title: `Visit completed: ${item.professional}`, detail: `${item.organization} · ${item.purpose}`, date: item.date })),
    ...followUps.filter(item => item.status === "completed").map(item => ({ id: item.id, icon: MessageSquare, title: `Follow-up completed: ${item.contact}`, detail: `${item.organization} · ${item.reason}`, date: item.dueDate })),
  ].sort((a, b) => b.date.localeCompare(a.date));
  return <div className="p-6"><PageHeader title="Field Activity" description="Completed visits and follow-ups from your operational records" /><Panel padding="lg">{activity.length ? <div className="space-y-3">{activity.map(item => { const Icon = item.icon; return <article key={item.id} className="flex gap-3 rounded-xl border border-[#E9E4DA] bg-[#FAF9F6] p-4"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#DCE9E6] text-[#173F38]"><Icon className="h-4 w-4" /></span><div className="min-w-0 flex-1"><h2 className="text-sm font-semibold text-[#141716]">{item.title}</h2><p className="mt-1 text-xs text-[#68645C]">{item.detail}</p></div><span className="flex items-center gap-1 text-xs text-[#68645C]"><Calendar className="h-3.5 w-3.5" />{new Date(item.date).toLocaleDateString()}</span></article>; })}</div> : <p className="py-10 text-center text-sm text-[#68645C]">Completed work will appear here.</p>}</Panel></div>;
}
