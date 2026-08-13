"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, FlaskConical } from "lucide-react";
import type { UserRole } from "@/types";
import AuthShell from "@/components/auth/AuthShell";
import RegistrationProgress from "@/components/auth/RegistrationProgress";
import RoleSelector from "@/components/auth/RoleSelector";
import Button from "@/components/shared/Button";
import { getActivePrototypeUser, updateActivePrototypeUser } from "@/lib/prototype-users";
import { publicFeatures } from "@/lib/public-features";

export default function RegisterRolePage() {
  const router = useRouter(); const [role, setRole] = useState<UserRole>(); const [ready, setReady] = useState(false);
  useEffect(() => { if (!publicFeatures.prototypeRegistration) router.replace("/login"); }, [router]);
  useEffect(() => { const user = getActivePrototypeUser(); if (!user) { router.replace("/register"); return; } queueMicrotask(() => { setRole(user.role); setReady(true); }); }, [router]);
  if (!publicFeatures.prototypeRegistration || !ready) return null;
  return <AuthShell compact><RegistrationProgress current={2} /><Link href="/register" className="mb-6 inline-flex items-center gap-2 text-[12px] font-medium text-[#57544E] hover:text-[#173F38]"><ArrowLeft className="h-4 w-4" />Account details</Link><div className="mb-7"><p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#173F38]">Your workspace</p><h1 className="text-[32px] font-semibold tracking-[-0.04em] text-[#141716]">How will you use SureCure?</h1><p className="mt-2 text-[14px] text-[#57544E]">Choose the experience that best fits your healthcare journey.</p></div><RoleSelector value={role} onChange={setRole} /><div className="mt-7 flex flex-col-reverse items-center justify-between gap-4 sm:flex-row"><p className="flex items-center gap-2 text-[11px] text-[#68645C]"><FlaskConical className="h-3.5 w-3.5" />Prototype only: demo roles can be changed later.</p><Button disabled={!role} onClick={() => { if (!role) return; updateActivePrototypeUser({ role, onboardingStep: "verify" }); router.push(`/register/verify?role=${role}`); }} className="w-full gap-2 sm:w-auto">Continue <ArrowRight className="h-4 w-4" /></Button></div></AuthShell>;
}
