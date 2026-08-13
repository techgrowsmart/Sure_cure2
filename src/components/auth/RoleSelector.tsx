"use client";

import type { LucideIcon } from "lucide-react";
import { UserRound, Stethoscope, Building2, Ambulance, BriefcaseBusiness, CheckCircle2 } from "lucide-react";
import type { UserRole } from "@/types";
import { cn } from "@/lib/utils";

const roles: Array<{ id: UserRole; name: string; description: string; support: string; icon: LucideIcon; featured?: boolean }> = [
  { id: "patient", name: "Patient", description: "Find doctors, hospitals, diagnostics and manage your health.", support: "Personal care and health records", icon: UserRound, featured: true },
  { id: "doctor", name: "Doctor", description: "Manage patients, appointments and your professional presence.", support: "Clinical workspace", icon: Stethoscope },
  { id: "vendor", name: "Healthcare Vendor", description: "Run your hospital, clinic, lab, pharmacy or healthcare facility.", support: "Facility operations", icon: Building2 },
  { id: "ambulance", name: "Ambulance Provider", description: "Manage emergency requests, fleet and service availability.", support: "Emergency operations", icon: Ambulance },
  { id: "medical-representative", name: "Medical Representative", description: "Manage healthcare relationships, visits and professional activities.", support: "Professional workspace", icon: BriefcaseBusiness },
];

export default function RoleSelector({ value, onChange }: { value?: UserRole; onChange: (role: UserRole) => void }) {
  return <div role="radiogroup" aria-label="SureCure account role" className="grid gap-3 md:grid-cols-2">{roles.map((role) => { const Icon = role.icon; const selected = value === role.id; return <button key={role.id} type="button" role="radio" aria-checked={selected} onClick={() => onChange(role.id)} className={cn("group relative rounded-[14px] border bg-white p-5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[#173F38] hover:shadow-[0_8px_28px_rgba(23,63,56,0.08)]", role.featured && "md:col-span-2 md:flex md:items-center md:gap-5", selected ? "border-[#173F38] bg-[#F2F8F6] ring-1 ring-[#173F38]" : "border-[#DDDCD7]")}><span className="mb-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-[11px] bg-[#DCE9E6] text-[#173F38] md:mb-0"><Icon className="h-5 w-5" /></span><span className="block"><span className="flex items-center gap-2 text-[15px] font-semibold text-[#141716]">{role.name}{selected && <CheckCircle2 className="h-4 w-4 text-[#173F38]" />}</span><span className="mt-1.5 block text-[12px] leading-5 text-[#57544E]">{role.description}</span><span className="mt-3 block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8A8780]">{role.support}</span></span></button>; })}</div>;
}
