"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Mail, Smartphone, ShieldCheck } from "lucide-react";
import type { UserRole } from "@/types";
import { loginAsRole } from "@/lib/prototype-auth";
import { getActivePrototypeUser, updateActivePrototypeUser } from "@/lib/prototype-users";
import AuthShell from "./AuthShell";
import RegistrationProgress from "./RegistrationProgress";
import OtpInput from "./OtpInput";
import Button from "@/components/shared/Button";

const validRoles: UserRole[] = ["patient", "doctor", "vendor", "ambulance", "medical-representative"];

export default function VerificationForm({ requestedRole }: { requestedRole?: string }) {
  const router = useRouter(); const [code, setCode] = useState(""); const [error, setError] = useState(""); const [userInfo, setUserInfo] = useState<{ email: string; phone: string; role: UserRole }>(); const [seconds, setSeconds] = useState(30);
  useEffect(() => { const user = getActivePrototypeUser(); const role = validRoles.includes(requestedRole as UserRole) ? requestedRole as UserRole : user?.role; if (!user || !role) { router.replace(user ? "/register/role" : "/register"); return; } queueMicrotask(() => setUserInfo({ email: user.email, phone: user.phone, role })); }, [requestedRole, router]);
  useEffect(() => { if (seconds <= 0) return; const timer = setTimeout(() => setSeconds(seconds - 1), 1000); return () => clearTimeout(timer); }, [seconds]);
  const verify = async () => { if (code !== "123456") { setError("That verification code is incorrect. Try 123456 for this prototype."); return; } if (!userInfo) return; updateActivePrototypeUser({ role: userInfo.role, phoneVerified: true, emailVerified: true, onboardingStep: userInfo.role === "patient" ? "basic-details" : "setup" }); await loginAsRole(userInfo.role); router.push(userInfo.role === "patient" ? "/patient/onboarding/basic-details" : `/${userInfo.role}/onboarding`); };
  if (!userInfo) return null;
  return <AuthShell><RegistrationProgress current={3} /><Link href="/register/role" className="mb-6 inline-flex items-center gap-2 text-[12px] font-medium text-[#57544E] hover:text-[#173F38]"><ArrowLeft className="h-4 w-4" />Choose another role</Link><div className="mb-7"><p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#173F38]">Contact verification</p><h1 className="text-[30px] font-semibold tracking-[-0.035em] text-[#141716]">Verify your contact details</h1><p className="mt-2 text-[14px] leading-6 text-[#57544E]">Enter the six-digit code sent to your mobile and email.</p></div><div className="mb-6 grid gap-3 sm:grid-cols-2"><div className="rounded-[11px] border border-[#DDDCD7] bg-white p-4"><Smartphone className="mb-2 h-4 w-4 text-[#173F38]" /><p className="text-[11px] text-[#68645C]">Mobile Number</p><p className="mt-1 text-[13px] font-medium text-[#141716]">+91 ••••••{userInfo.phone.slice(-4)}</p></div><div className="rounded-[11px] border border-[#DDDCD7] bg-white p-4"><Mail className="mb-2 h-4 w-4 text-[#173F38]" /><p className="text-[11px] text-[#68645C]">Email Address</p><p className="mt-1 truncate text-[13px] font-medium text-[#141716]">{userInfo.email}</p></div></div><label className="mb-3 block text-[13px] font-medium text-[#141716]">Verification code</label><OtpInput value={code} onChange={(value) => { setCode(value); setError(""); }} error={error} /><Button onClick={verify} disabled={code.length !== 6} className="mt-6 w-full gap-2">Verify and Continue <ArrowRight className="h-4 w-4" /></Button><div className="mt-5 flex items-center justify-between text-[12px]"><button type="button" disabled={seconds > 0} onClick={() => { setSeconds(30); setCode(""); }} className="font-medium text-[#173F38] disabled:text-[#8A8780]">{seconds > 0 ? `Resend code in ${seconds}s` : "Resend code"}</button><button type="button" onClick={() => { setCode("123456"); setError(""); }} className="text-[#57544E] hover:text-[#173F38]">Use Demo Code</button></div><p className="mt-8 flex items-center justify-center gap-2 text-[11px] text-[#68645C]"><ShieldCheck className="h-3.5 w-3.5" />Code for prototype testing: 123456</p></AuthShell>;
}
