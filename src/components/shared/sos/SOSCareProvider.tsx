"use client";

import { createContext, useContext, useState } from "react";
import { AlertTriangle, Ambulance, Building2, CheckCircle2, Clock, LocateFixed, MapPin, Stethoscope } from "lucide-react";
import Dialog from "@/components/shared/Dialog";
import Button from "@/components/shared/Button";
import { demoData } from "@/data/demo";
import { getSession } from "@/lib/prototype-auth";
import type { SOSCareType, SOSRequestRecord } from "@/lib/sos/types";
import { cn } from "@/lib/utils";
import { usePatientLocation } from "@/lib/patient/use-patient-location";
import WhatsAppConnectButton from "@/components/patient/contact/WhatsAppConnectButton";

const SOSContext = createContext<(() => void) | null>(null);

export function useSOSCare() {
  const open = useContext(SOSContext);
  if (!open) throw new Error("useSOSCare must be used within SOSCareProvider");
  return open;
}

const fieldClass = "h-11 w-full rounded-[10px] border border-[#C8CAC5] bg-white px-3 text-[13px] outline-none focus:border-[#173F38] focus:ring-2 focus:ring-[#DCE9E6]";

export default function SOSCareProvider({ children }: { children: React.ReactNode }) {
  const { location, detectCurrentLocation } = usePatientLocation();
  const [open, setOpen] = useState(false);
  const [option, setOption] = useState<SOSCareType>("ambulance");
  const [providerId, setProviderId] = useState(demoData.ambulance.providers[0]?.id ?? "");
  const [contact, setContact] = useState("");
  const [pickup, setPickup] = useState(location.formattedLabel);
  const [destination, setDestination] = useState("");
  const [notes, setNotes] = useState("");
  const [critical, setCritical] = useState(false);
  const [consent, setConsent] = useState(false);
  const [coordinates, setCoordinates] = useState<{ latitude: number; longitude: number }>({ latitude: location.latitude, longitude: location.longitude });
  const [locating, setLocating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState<SOSRequestRecord>();

  const choices = [
    { id: "ambulance" as const, label: "Emergency Ambulance", icon: Ambulance },
    { id: "doctor" as const, label: "Urgent Doctor", icon: Stethoscope },
    { id: "facility" as const, label: "Emergency Facility", icon: Building2 },
  ];

  const reset = () => {
    setCreated(undefined); setError(""); setContact(""); setPickup(location.formattedLabel); setDestination(""); setNotes("");
    setCritical(false); setConsent(false); setCoordinates({ latitude: location.latitude, longitude: location.longitude }); setOption("ambulance");
  };

  const openDialog = () => { reset(); setOpen(true); };
  const closeDialog = () => { if (!submitting) setOpen(false); };

  const useLocation = async () => {
    setLocating(true); setError("");
    try {
      await detectCurrentLocation();
      setPickup(location.formattedLabel);
      setCoordinates({ latitude: location.latitude, longitude: location.longitude });
    } catch {
      setError("Location permission was not available. Enter the pickup address manually.");
    } finally {
      setLocating(false);
    }
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault(); setError("");
    if (!consent) { setError("Confirm that the pickup and contact information may be shared with the dispatch team."); return; }
    const patientName = getSession()?.name ?? "SureCure Patient";
    const selectedProvider = option === "ambulance" ? demoData.ambulance.providers.find((item) => item.id === providerId) : undefined;
    setSubmitting(true);
    try {
      const response = await fetch("/api/sos/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ careType: option, patientName, patientContact: contact, pickupAddress: pickup, destination, medicalNotes: notes, critical, coordinates, providerId: selectedProvider?.id, providerName: selectedProvider?.name }),
      });
      const payload = await response.json() as { record?: SOSRequestRecord; error?: string };
      if (!response.ok || !payload.record) throw new Error(payload.error || "Unable to create the SOS request.");
      setCreated(payload.record);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to create the SOS request. Please try again.");
    } finally { setSubmitting(false); }
  };

  return <SOSContext.Provider value={openDialog}>{children}<Dialog isOpen={open} onClose={closeDialog} title="Book emergency SOS care" size="lg">
    {created ? <div className="py-2"><div className="rounded-[16px] border border-[#B9D5CF] bg-[#F2F8F6] p-5"><CheckCircle2 className="h-9 w-9 text-[#17735D]" /><h3 className="mt-4 text-[20px] font-semibold text-[#141716]">SOS request received</h3><p className="mt-2 text-[13px] leading-5 text-[#57544E]">Your request is now visible to the SureCure dispatch workspace. Keep your phone available for contact.</p><dl className="mt-5 grid gap-3 rounded-[12px] bg-white p-4 text-[12px] sm:grid-cols-2"><div><dt className="text-[#68645C]">Reference</dt><dd className="mt-1 font-semibold text-[#141716]">{created.id}</dd></div><div><dt className="text-[#68645C]">Status</dt><dd className="mt-1 font-semibold capitalize text-[#C93635]">{created.status}</dd></div><div className="sm:col-span-2"><dt className="text-[#68645C]">Pickup</dt><dd className="mt-1 font-medium text-[#141716]">{created.pickupAddress}</dd></div></dl></div><div className="mt-4 flex justify-end"><Button type="button" onClick={closeDialog}>Done</Button></div></div> : <form onSubmit={submit}>
      <div className="rounded-[12px] border border-[#E8B9B8] bg-[#FFF7F5] p-3 text-[12px] leading-5 text-[#7D2928]"><span className="font-semibold">For immediate life-threatening danger, call 112.</span> This form records the request in SureCure’s dispatch workflow; submission alone does not guarantee an emergency unit has been assigned.</div>
      <div className="mt-5 grid gap-2 sm:grid-cols-3">{choices.map(({ id, label, icon: Icon }) => <button key={id} type="button" onClick={() => setOption(id)} className={cn("flex items-center gap-3 rounded-[12px] border p-3 text-left text-[12px] font-semibold transition-colors", option === id ? "border-[#C93635] bg-[#FFF7F5] text-[#8F2525]" : "border-[#DDDCD7] hover:border-[#C8CAC5]")}><span className="flex h-9 w-9 items-center justify-center rounded-[9px] bg-white"><Icon className="h-4 w-4" /></span>{label}</button>)}</div>
      {option === "ambulance" && <fieldset className="mt-5"><legend className="text-[12px] font-semibold text-[#141716]">Preferred ambulance provider</legend><div className="mt-2 grid gap-2 sm:grid-cols-2">{demoData.ambulance.providers.slice(0, 2).map((provider) => <div key={provider.id} className={cn("flex items-center gap-2 rounded-[12px] border p-3", providerId === provider.id ? "border-[#C93635] bg-[#FFF9F7]" : "border-[#DDDCD7]")}><label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3"><input type="radio" name="sos-provider" value={provider.id} checked={providerId === provider.id} onChange={() => setProviderId(provider.id)} className="accent-[#C93635]" /><span className="min-w-0"><span className="block truncate text-[12px] font-semibold">{provider.name}</span><span className="mt-1 flex items-center gap-1 text-[10px] text-[#68645C]"><Clock className="h-3 w-3" />Listed response range: {provider.responseTime}</span></span></label><WhatsAppConnectButton contact={provider.whatsappContact} providerId={provider.id} providerName={provider.name} providerType="ambulance-provider" source="ambulance_sos" variant="icon" /></div>)}</div></fieldset>}
      <div className="mt-5 grid gap-4 sm:grid-cols-2"><label className="text-[12px] font-semibold text-[#141716]">Contact number<input value={contact} onChange={(e) => setContact(e.target.value)} inputMode="tel" autoComplete="tel" required placeholder="Mobile number" className={`${fieldClass} mt-2`} /></label><label className="text-[12px] font-semibold text-[#141716]">Destination <span className="font-normal text-[#8A8780]">(optional)</span><input value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Hospital or destination" className={`${fieldClass} mt-2`} /></label></div>
      <label className="mt-4 block text-[12px] font-semibold text-[#141716]">Pickup location<div className="mt-2 flex gap-2"><input value={pickup} onChange={(e) => setPickup(e.target.value)} required placeholder="Building, street, landmark and area" className={fieldClass} /><button type="button" onClick={useLocation} disabled={locating} className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-[10px] border border-[#C8CAC5] px-3 text-[11px] font-semibold text-[#173F38]"><LocateFixed className="h-4 w-4" />{locating ? "Locating…" : "Use location"}</button></div>{coordinates && <span className="mt-1.5 flex items-center gap-1 text-[10px] font-normal text-[#17735D]"><MapPin className="h-3 w-3" />Location coordinates attached</span>}</label>
      <label className="mt-4 block text-[12px] font-semibold text-[#141716]">Medical notes <span className="font-normal text-[#8A8780]">(optional)</span><textarea value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={500} rows={3} placeholder="Symptoms, accessibility details, or assistance needed" className="mt-2 w-full resize-none rounded-[10px] border border-[#C8CAC5] bg-white p-3 text-[13px] outline-none focus:border-[#173F38] focus:ring-2 focus:ring-[#DCE9E6]" /></label>
      <div className="mt-4 flex flex-col gap-3 rounded-[12px] bg-[#FAF9F6] p-3 text-[11px] text-[#57544E] sm:flex-row"><label className="flex items-start gap-2"><input type="checkbox" checked={critical} onChange={(e) => setCritical(e.target.checked)} className="mt-0.5 accent-[#C93635]" /><AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#C93635]" />Mark as critical only for immediate medical danger</label><label className="flex items-start gap-2"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 accent-[#173F38]" />Share these details with the SureCure dispatch workspace</label></div>
      {error && <p role="alert" className="mt-4 rounded-[10px] border border-[#E8B9B8] bg-[#FFF4F3] px-3 py-2 text-[12px] text-[#A52B2A]">{error}</p>}
      <div className="mt-5 flex justify-end gap-2"><Button type="button" variant="outline" onClick={closeDialog} disabled={submitting}>Cancel</Button><Button type="submit" disabled={submitting} className="bg-[#A42727] hover:bg-[#8F2020]">{submitting ? "Sending request…" : "Send SOS request"}</Button></div>
    </form>}
  </Dialog></SOSContext.Provider>;
}
