"use client";

import { useEffect, useState } from "react";
import WhatsAppIcon from "@/components/shared/WhatsAppIcon";

export default function PublicWhatsAppSettings({ initialNumber = "" }: { storageKey?: string; initialNumber?: string }) {
  const [number, setNumber] = useState(initialNumber);
  const [enabled, setEnabled] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let active = true; fetch("/api/profile/whatsapp", { cache: "no-store" }).then(response => response.ok ? response.json() : Promise.reject()).then(value => { if (active) { setNumber(value.number ?? initialNumber); setEnabled(Boolean(value.enabled)); } }).catch(() => undefined); return () => { active = false; };
  }, [initialNumber]);

  const save = async () => {
    const response = await fetch("/api/profile/whatsapp", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ number, enabled }) });
    if (response.ok) { setSaved(true); window.setTimeout(() => setSaved(false), 1800); }
  };

  return <section className="mb-6 rounded-[16px] border border-[#D9E8DF] bg-white p-5 shadow-sm">
    <div className="flex items-start gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#F0FBF5]"><WhatsAppIcon className="h-5 w-5 text-[#25D366]" /></span><div><h2 className="text-[15px] font-semibold text-[#141716]">Public WhatsApp contact</h2><p className="mt-1 text-[12px] text-[#68645C]">Only this explicitly configured business contact can appear to patients.</p></div></div>
    <div className="mt-4 grid gap-3 sm:grid-cols-[110px_minmax(0,1fr)]"><label className="text-[11px] font-semibold text-[#57544E]">Country code<input value="+91" readOnly className="mt-1.5 h-10 w-full rounded-[9px] border border-[#DDDCD7] bg-[#F8F7F3] px-3" /></label><label className="text-[11px] font-semibold text-[#57544E]">WhatsApp Business Number<input value={number} onChange={(event) => setNumber(event.target.value)} inputMode="tel" placeholder="10-digit public number" className="mt-1.5 h-10 w-full rounded-[9px] border border-[#C8CAC5] px-3 outline-none focus:border-[#173F38]" /></label></div>
    <label className="mt-4 flex items-start gap-2 text-[12px] text-[#383B39]"><input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} className="mt-0.5 accent-[#173F38]" />Allow patients to contact this public number on WhatsApp</label>
    <div className="mt-4 flex items-center justify-between"><span className="text-[11px] text-[#8A8780]">Status: Not verified</span><button type="button" onClick={save} className="h-9 rounded-[9px] bg-[#173F38] px-4 text-[11px] font-semibold text-white">{saved ? "Saved" : "Save contact"}</button></div>
  </section>;
}
