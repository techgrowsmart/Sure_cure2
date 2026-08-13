"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Button from "@/components/shared/Button";
import PasswordField from "./PasswordField";
import { createPrototypeUser, prototypeEmailExists, prototypePhoneExists } from "@/lib/prototype-users";

type Fields = { fullName: string; email: string; phone: string; password: string; confirmPassword: string; terms: boolean };
type Errors = Partial<Record<keyof Fields, string>>;
const initial: Fields = { fullName: "", email: "", phone: "", password: "", confirmPassword: "", terms: false };
const inputClass = "h-12 w-full rounded-[10px] border border-[#C8CAC5] bg-white px-4 text-[14px] text-[#141716] outline-none transition-all duration-150 placeholder:text-[#8A8780] focus:border-[#173F38] focus:ring-2 focus:ring-[#DCE9E6]";

export default function RegistrationForm() {
  const router = useRouter();
  const [fields, setFields] = useState(initial);
  const [errors, setErrors] = useState<Errors>({});
  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => { setFields((current) => ({ ...current, [key]: value })); setErrors((current) => ({ ...current, [key]: undefined })); };
  const strength = fields.password.length >= 8 && /\d/.test(fields.password) ? 2 : fields.password.length > 0 ? 1 : 0;

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Errors = {};
    if (!fields.fullName.trim()) next.fullName = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(fields.email)) next.email = "Enter a valid email address.";
    else if (prototypeEmailExists(fields.email)) next.email = "An account already uses this email.";
    if (!/^\d{10}$/.test(fields.phone)) next.phone = "Enter a 10-digit mobile number.";
    else if (prototypePhoneExists(fields.phone)) next.phone = "An account already uses this mobile number.";
    if (fields.password.length < 8 || !/\d/.test(fields.password)) next.password = "Use at least 8 characters and one number.";
    if (fields.confirmPassword !== fields.password) next.confirmPassword = "Passwords do not match.";
    if (!fields.terms) next.terms = "Accept the terms and privacy policy to continue.";
    setErrors(next);
    if (Object.keys(next).length) return;
    createPrototypeUser(fields);
    router.push("/register/role");
  };

  return <form onSubmit={submit} noValidate className="space-y-5">
    <div><label htmlFor="fullName" className="mb-2 block text-[13px] font-medium text-[#141716]">Full Name</label><input id="fullName" value={fields.fullName} onChange={(event) => set("fullName", event.target.value)} autoComplete="name" aria-invalid={Boolean(errors.fullName)} className={inputClass} placeholder="Your full name" />{errors.fullName && <p className="mt-1.5 text-[12px] text-[#C93635]">{errors.fullName}</p>}</div>
    <div><label htmlFor="registerEmail" className="mb-2 block text-[13px] font-medium text-[#141716]">Email Address</label><input id="registerEmail" type="email" value={fields.email} onChange={(event) => set("email", event.target.value)} autoComplete="email" aria-invalid={Boolean(errors.email)} className={inputClass} placeholder="you@example.com" />{errors.email && <p className="mt-1.5 text-[12px] text-[#C93635]">{errors.email}</p>}</div>
    <div><label htmlFor="phone" className="mb-2 block text-[13px] font-medium text-[#141716]">Mobile Number</label><div className="flex"><span className="flex h-12 items-center rounded-l-[10px] border border-r-0 border-[#C8CAC5] bg-[#EFEDE7] px-3 text-[13px] font-medium text-[#57544E]">+91</span><input id="phone" inputMode="numeric" value={fields.phone} onChange={(event) => set("phone", event.target.value.replace(/\D/g, "").slice(0, 10))} autoComplete="tel" aria-invalid={Boolean(errors.phone)} className={`${inputClass} rounded-l-none`} placeholder="10-digit number" /></div>{errors.phone && <p className="mt-1.5 text-[12px] text-[#C93635]">{errors.phone}</p>}</div>
    <div className="grid gap-5 sm:grid-cols-2"><PasswordField id="password" label="Password" value={fields.password} onChange={(value) => set("password", value)} error={errors.password} describedBy="password-help" /><PasswordField id="confirmPassword" label="Confirm Password" value={fields.confirmPassword} onChange={(value) => set("confirmPassword", value)} error={errors.confirmPassword} /></div>
    <div id="password-help" className="flex items-center gap-3"><div className="flex flex-1 gap-1">{[1, 2].map((part) => <span key={part} className={`h-1 flex-1 rounded-full ${strength >= part ? "bg-[#173F38]" : "bg-[#E9E4DA]"}`} />)}</div><span className="text-[11px] text-[#68645C]">8+ characters · one number</span></div>
    <div><label className="flex cursor-pointer items-start gap-3"><input type="checkbox" checked={fields.terms} onChange={(event) => set("terms", event.target.checked)} className="mt-0.5 h-4 w-4 accent-[#173F38]" /><span className="text-[12px] leading-5 text-[#57544E]">I agree to the <Link href="#" className="font-medium text-[#173F38] underline-offset-2 hover:underline">Terms of Service</Link> and <Link href="#" className="font-medium text-[#173F38] underline-offset-2 hover:underline">Privacy Policy</Link>.</span></label>{errors.terms && <p className="mt-1.5 text-[12px] text-[#C93635]">{errors.terms}</p>}</div>
    <Button type="submit" className="w-full gap-2">Create Account <ArrowRight className="h-4 w-4" /></Button>
    <div className="flex items-center justify-center gap-2 text-[11px] text-[#68645C]"><ShieldCheck className="h-3.5 w-3.5" />Your information stays private and secure.</div>
    <div className="flex flex-col items-center gap-2 border-t border-[#E9E4DA] pt-4 text-center">
      <button type="button" onClick={() => setFields({ fullName: "Demo User", email: "newuser@surecure.test", phone: "9876543210", password: "SureCure123", confirmPassword: "SureCure123", terms: true })} className="text-[12px] font-medium text-[#57544E] hover:text-[#173F38]">Fill Demo Details</button>
      <button type="button" onClick={() => { const suffix = Date.now().toString().slice(-9); createPrototypeUser({ fullName: "Demo User", email: `newuser+${suffix}@surecure.test`, phone: `9${suffix}`, password: "SureCure123" }); router.push("/register/role"); }} className="text-[11px] text-[#8A8780] underline-offset-2 hover:text-[#173F38] hover:underline">Continue with Demo Registration</button>
    </div>
  </form>;
}
