"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { UserRole } from "@/types";
import Button from "@/components/shared/Button";
import OnboardingFrame from "./OnboardingFrame";
import { getActivePrototypeUser, updateActivePrototypeUser } from "@/lib/prototype-users";

const config: Record<Exclude<UserRole, "patient">, { title: string; description: string; fields: [string, string, string]; success: string }> = {
  doctor: { title: "Professional registration", description: "Build a trusted clinical presence for patients and your practice.", fields: ["Medical registration number", "Primary specialty", "Practice or hospital"], success: "Your professional profile is ready for review" },
  vendor: { title: "Facility registration", description: "Tell us about the healthcare facility you operate.", fields: ["Facility name", "Facility type", "Primary service"], success: "Facility registration submitted" },
  ambulance: { title: "Provider registration", description: "Set up your emergency transport service and coverage.", fields: ["Provider or company name", "Service type", "Primary coverage city"], success: "Provider registration submitted" },
  "medical-representative": { title: "Professional setup", description: "Create a focused workspace for your healthcare relationships.", fields: ["Organization or company", "Territory", "Specialty focus"], success: "Your workspace is ready" },
};

export default function RoleOnboarding({ role }: { role: Exclude<UserRole, "patient"> }) {
  const router = useRouter(); const details = config[role]; const [values, setValues] = useState(["", "", ""]); const [complete, setComplete] = useState(false);
  useEffect(() => { const user = getActivePrototypeUser(); if (!user || user.role !== role || !user.phoneVerified) router.replace("/register"); }, [role, router]);
  if (complete) return <OnboardingFrame title={details.title} description={details.description} step={4} total={4}><div className="py-8 text-center"><span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DCE9E6]"><CheckCircle2 className="h-8 w-8 text-[#173F38]" /></span><h1 className="mx-auto mt-6 max-w-lg text-[28px] font-semibold tracking-[-0.035em]">{details.success}</h1><p className="mx-auto mt-3 max-w-md text-[14px] leading-6 text-[#57544E]">Your SureCure account and workspace have been created. You can continue refining details from settings.</p><Button className="mt-7" onClick={() => { updateActivePrototypeUser({ onboardingStep: "complete", onboardingCompleted: true, registrationCompleted: true }); router.push(`/${role}/dashboard`); }}>Continue to Dashboard</Button></div></OnboardingFrame>;
  return <OnboardingFrame title={details.title} description={details.description} step={1} total={4}><p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#173F38]">Setup details</p><h1 className="mt-2 text-[24px] font-semibold tracking-[-0.03em]">Start your {role === "medical-representative" ? "professional" : role} profile</h1><p className="mb-7 mt-2 text-[13px] leading-6 text-[#57544E]">Provide the essentials now. Documents and operational details can be completed in your workspace.</p><div className="space-y-5">{details.fields.map((field, index) => <div key={field}><label htmlFor={`field-${index}`} className="mb-2 block text-[13px] font-medium">{field}</label><input id={`field-${index}`} value={values[index]} onChange={(event) => setValues((current) => current.map((value, valueIndex) => valueIndex === index ? event.target.value : value))} className="h-12 w-full rounded-[10px] border border-[#C8CAC5] bg-[#FAF9F6] px-4 text-[14px] outline-none focus:border-[#173F38] focus:ring-2 focus:ring-[#DCE9E6]" /></div>)}</div><div className="mt-7 rounded-[10px] bg-[#F8F7F3] p-4 text-[11px] leading-5 text-[#68645C]">Verification and document review are represented as prototype steps. No real credentials are submitted.</div><Button disabled={values.some((value) => !value.trim())} className="mt-6 w-full gap-2" onClick={() => setComplete(true)}>Review and Submit <ArrowRight className="h-4 w-4" /></Button></OnboardingFrame>;
}
