"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Building2, CalendarDays, FileHeart, FileText, HeartPulse, IdCard, MessageSquare, ReceiptText, Settings, ShieldPlus, Stethoscope, UsersRound } from "lucide-react";
import { cn } from "@/lib/utils";
import SidebarBrand from "@/components/shared/SidebarBrand";
import { getSpotlightNavigationItem } from "@/lib/navigation/spotlight-navigation";

const spotlight = getSpotlightNavigationItem("doctor");

const items = [
  ["/doctor/dashboard", "Overview", Activity], ["/doctor/appointments", "Appointments", CalendarDays], ["/doctor/patients", "Patients", UsersRound], ["/doctor/reports", "Reports", FileText],
  ["/doctor/reports", "Prescriptions", FileHeart], ["/doctor/appointments", "Messages", MessageSquare], ["/doctor/profile", "Profile", IdCard], ["/doctor/health-thoughts", "Thoughts", HeartPulse],
  [spotlight.href, spotlight.label, spotlight.icon], ["/doctor/patients", "Team", Stethoscope], ["/doctor/settings", "Insurance", ShieldPlus], ["/medical-representative/contacts", "Med Reps", Building2], ["/doctor/settings", "Billing", ReceiptText], ["/doctor/settings", "Settings", Settings],
] as const;

export default function DoctorSidebar() {
  const pathname = usePathname();
  return <aside className="app-role-sidebar flex w-14 shrink-0 flex-col border-r border-[#DDDCD7] bg-[#F7F6F1] md:w-[var(--doctor-sidebar-width)]"><SidebarBrand href="/doctor/dashboard" label="SureCure provider home" />
    <nav className="app-sidebar-nav hidden flex-1 px-3 py-4 md:block"><p className="mb-2 px-3 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8A8780]">Workspace</p><ul className="space-y-0.5">{items.map(([href, label, Icon], index) => { const active = pathname === href && ((label === "Profile") || !items.slice(0, index).some(([earlierHref]) => earlierHref === href)); return <li key={label}><Link href={href} className={cn("relative flex items-center gap-3 rounded-[7px] px-3 py-2 text-[12px] font-medium text-[#57544E] transition-colors hover:bg-[#ECE8DF] hover:text-[#141716]", active && "bg-[#E9E4DA] text-[#141716] before:absolute before:inset-y-1 before:left-0 before:w-[3px] before:rounded-full before:bg-[#173F38]")}><Icon className="h-[17px] w-[17px]" />{label}</Link></li>; })}</ul></nav>
  </aside>;
}
