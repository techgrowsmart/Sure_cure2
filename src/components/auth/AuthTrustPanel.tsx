import Link from "next/link";
import { BadgeCheck, LockKeyhole, PanelsTopLeft, MessageCircleMore, MapPinned } from "lucide-react";
import BrandLogo from "@/components/shared/BrandLogo";

const trust = [
  [BadgeCheck, "Verified Healthcare Network"],
  [LockKeyhole, "Secure Personal Data"],
  [PanelsTopLeft, "Role-Based Healthcare Workspaces"],
] as const;

const loginTrust = [
  [BadgeCheck, "Verified Providers"],
  [MessageCircleMore, "Direct Communication"],
  [MapPinned, "Location-based Discovery"],
] as const;

export default function AuthTrustPanel({ mode = "register" }: { mode?: "login" | "register" }) {
  const isLogin = mode === "login";
  const trustItems = isLogin ? loginTrust : trust;
  return <aside className="relative hidden min-h-screen overflow-hidden bg-[#0B3029] px-10 py-9 text-white lg:flex lg:w-[43%] lg:flex-col xl:px-16">
    <div className="absolute -right-28 top-24 h-80 w-80 rounded-full border border-white/10" /><div className="absolute -right-10 top-48 h-48 w-48 rounded-full bg-[#C7E8E1]/10 blur-2xl" />
    <Link href="/login" aria-label="SureCure home" className="relative"><BrandLogo size="lg" inverse /></Link>
    <div className="relative my-auto max-w-xl py-12"><p className="mb-5 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#C7E8E1]">{isLogin ? "Your Complete Healthcare Companion" : "One account. Thoughtful care."}</p><h1 className="max-w-lg text-[42px] font-semibold leading-[1.08] tracking-[-0.045em] xl:text-[52px]">{isLogin ? "Care, connected around you." : "Healthcare that starts with you."}</h1><p className="mt-6 max-w-lg text-[15px] leading-7 text-white/70">{isLogin ? "Connecting patients seamlessly with nearby verified healthcare providers for a modern, concierge-style medical experience." : "Create your SureCure account to discover trusted care, manage your health, or run your healthcare workspace."}</p><div className="mt-11 grid gap-3">{trustItems.map(([Icon, label]) => <div key={label} className="flex items-center gap-3 text-[13px] text-white/80"><span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-white/8"><Icon className="h-4 w-4 text-[#C7E8E1]" /></span>{label}</div>)}</div></div>
    <footer className="relative flex gap-5 text-[11px] text-white/45"><Link href="#">Privacy Policy</Link><Link href="#">Terms of Service</Link></footer>
  </aside>;
}
