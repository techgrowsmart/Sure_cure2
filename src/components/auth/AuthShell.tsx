import Link from "next/link";
import AuthTrustPanel from "./AuthTrustPanel";
import BrandLogo from "@/components/shared/BrandLogo";

export default function AuthShell({ children, compact = false, mode = "register" }: { children: React.ReactNode; compact?: boolean; mode?: "login" | "register" }) {
  return <main className="min-h-screen bg-[#FAF9F6] lg:flex"><AuthTrustPanel mode={mode} /><section className="flex min-h-screen flex-1 flex-col"><header className="flex items-center justify-between px-5 py-5 lg:px-10"><Link href="/login" aria-label="SureCure home" className="lg:hidden"><BrandLogo /></Link><span /><span className="text-[11px] text-[#68645C]">Private by design</span></header><div className="flex flex-1 items-center justify-center px-5 pb-12 pt-4 md:px-10"><div className={compact ? "w-full max-w-[720px]" : "w-full max-w-[520px]"}>{children}</div></div></section></main>;
}
