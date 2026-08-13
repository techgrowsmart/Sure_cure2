"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Ambulance, ArrowRight, BriefcaseBusiness, Building2, Eye, EyeOff, FlaskConical, KeyRound, Stethoscope, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { UserRole } from "@/types";
import AuthShell from "@/components/auth/AuthShell";
import Button from "@/components/shared/Button";
import Dialog from "@/components/shared/Dialog";
import { getDashboardPath, login } from "@/lib/prototype-auth";
import { getActivePrototypeUser, getRegistrationResumePath, type PrototypeUser } from "@/lib/prototype-users";
import { publicFeatures } from "@/lib/public-features";

const inputClass = "h-12 w-full rounded-[10px] border border-[#C8CAC5] bg-white px-4 text-[14px] text-[#141716] outline-none transition-all duration-150 placeholder:text-[#8A8780] focus:border-[#173F38] focus:ring-2 focus:ring-[#DCE9E6]";
const demoRoles: Array<{ role: UserRole; label: string; detail: string; icon: LucideIcon }> = [
  { role: "patient", label: "Continue as Patient", detail: "Discover and manage care", icon: UserRound },
  { role: "doctor", label: "Continue as Doctor", detail: "Clinical workspace", icon: Stethoscope },
  { role: "vendor", label: "Continue as Vendor", detail: "Facility operations", icon: Building2 },
  { role: "ambulance", label: "Continue as Ambulance Provider", detail: "Emergency services", icon: Ambulance },
  { role: "medical-representative", label: "Continue as Medical Representative", detail: "Professional relationships", icon: BriefcaseBusiness },
];

export default function LoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [unfinishedUser, setUnfinishedUser] = useState<PrototypeUser>();

  useEffect(() => {
    const active = getActivePrototypeUser();
    if (active && !active.registrationCompleted) queueMicrotask(() => setUnfinishedUser(active));
  }, []);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    const session = await login(identifier.trim(), password);
    if (!session) { setError("We couldn’t sign you in. Check your email, mobile number, and password."); return; }
    router.push(getDashboardPath(session.role));
  };

  const handleQuickDemo = async (role: UserRole) => {
    const identifiers: Record<UserRole, string> = { patient: "patient.001@surecure.local", doctor: "doctor.001@surecure.local", vendor: "vendor.001@surecure.local", ambulance: "ambulance.001@surecure.local", "medical-representative": "medrep.001@surecure.local" };
    const session = await login(identifiers[role], "SureCureDemo!2026");
    if (session) { setShortcutsOpen(false); router.push(getDashboardPath(session.role)); }
  };

  return <AuthShell mode="login">
    <div className="mb-9">
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#173F38]">Secure workspace access</p>
      <h1 className="text-[36px] font-semibold tracking-[-0.045em] text-[#141716]">Welcome back</h1>
      <p className="mt-3 text-[14px] leading-6 text-[#57544E]">Sign in to continue to your SureCure workspace.</p>
    </div>

    <form onSubmit={handleLogin} noValidate className="space-y-5">
      {error && <div role="alert" className="rounded-[10px] border border-[#E8B9B8] bg-[#FFF4F3] px-4 py-3 text-[12px] leading-5 text-[#A52B2A]">{error}</div>}
      <div>
        <label htmlFor="login-identifier" className="mb-2 block text-[13px] font-medium text-[#141716]">Email or Mobile Number</label>
        <input id="login-identifier" value={identifier} onChange={(event) => { setIdentifier(event.target.value); setError(""); }} autoComplete="username" required className={inputClass} placeholder="Enter your email or mobile number" />
      </div>
      <div>
        <div className="mb-2 flex items-center justify-between"><label htmlFor="login-password" className="text-[13px] font-medium text-[#141716]">Password</label><button type="button" onClick={() => window.dispatchEvent(new CustomEvent("surecure:feedback", { detail: "Password recovery is available in the production authentication service" }))} className="text-[11px] font-medium text-[#173F38] hover:underline">Forgot password?</button></div>
        <div className="relative"><input id="login-password" type={showPassword ? "text" : "password"} value={password} onChange={(event) => { setPassword(event.target.value); setError(""); }} autoComplete="current-password" required className={`${inputClass} pr-11`} placeholder="Enter your password" /><button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-[#68645C] hover:bg-[#EFEDE7]">{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button></div>
      </div>
      <Button type="submit" className="h-12 w-full gap-2 text-[14px]">Sign In <ArrowRight className="h-4 w-4" /></Button>
    </form>

    {publicFeatures.prototypeRegistration && <div className="mt-7 flex items-center justify-center gap-1.5 text-[13px] text-[#57544E]">New to SureCure? <Link href="/register" className="font-semibold text-[#173F38] underline-offset-3 hover:underline">Create New Account</Link></div>}

    {unfinishedUser && <Link href={getRegistrationResumePath(unfinishedUser)} className="mt-6 flex items-center justify-between rounded-[10px] border border-[#B9D5CF] bg-[#F2F8F6] px-4 py-3 transition-colors hover:bg-[#EAF4F1]"><span><span className="block text-[10px] font-semibold uppercase tracking-[0.13em] text-[#173F38]">Continue registration</span><span className="mt-1 block text-[12px] text-[#57544E]">Resume {unfinishedUser.role ? unfinishedUser.role.replace("-", " ") : "account"} setup</span></span><ArrowRight className="h-4 w-4 text-[#173F38]" /></Link>}

    {publicFeatures.demoAuth && <div className="mt-9 border-t border-[#E9E4DA] pt-5 text-center"><button type="button" onClick={() => setShortcutsOpen(true)} className="inline-flex items-center gap-2 text-[11px] font-medium text-[#8A8780] hover:text-[#173F38]"><FlaskConical className="h-3.5 w-3.5" />Prototype shortcuts</button></div>}

    {publicFeatures.demoAuth && <Dialog isOpen={shortcutsOpen} onClose={() => setShortcutsOpen(false)} title="Prototype shortcuts" size="sm">
      <p className="mb-4 text-[12px] leading-5 text-[#57544E]">Development-only access for exploring each SureCure workspace.</p>
      <button type="button" onClick={() => { setIdentifier("patient.001@surecure.local"); setPassword("SureCureDemo!2026"); setShortcutsOpen(false); }} className="mb-4 flex w-full items-center gap-3 rounded-[9px] border border-[#DDDCD7] bg-[#FAF9F6] px-3 py-2.5 text-left hover:border-[#173F38]"><KeyRound className="h-4 w-4 text-[#173F38]" /><span><span className="block text-[12px] font-semibold text-[#141716]">Fill development credentials</span><span className="block text-[10px] text-[#68645C]">patient.001@surecure.local</span></span></button>
      <div className="space-y-2">{demoRoles.map(({ role, label, detail, icon: Icon }) => <button key={role} type="button" onClick={() => handleQuickDemo(role)} className="flex w-full items-center gap-3 rounded-[9px] px-3 py-2.5 text-left transition-colors hover:bg-[#F2F8F6]"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[9px] bg-[#DCE9E6]"><Icon className="h-4 w-4 text-[#173F38]" /></span><span><span className="block text-[12px] font-semibold text-[#141716]">{label}</span><span className="block text-[10px] text-[#68645C]">{detail}</span></span></button>)}</div>
    </Dialog>}
  </AuthShell>;
}
