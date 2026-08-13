"use client";

import { useState } from "react";
import { ChevronDown, LogOut, MessageSquare, Settings, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { logout } from "@/lib/prototype-auth";
import { usePrototypeSession } from "@/lib/use-prototype-session";
import Avatar from "@/components/shared/Avatar";
import SearchBar from "@/components/shared/SearchBar";
import IconButton from "@/components/shared/IconButton";
import NotificationCenter from "@/components/shared/notifications/NotificationCenter";
import WorkspaceIdentity from "@/components/shared/WorkspaceIdentity";

export default function DoctorHeader() {
  const router = useRouter(); const [open, setOpen] = useState(false); const session = usePrototypeSession();
  return <header className="flex h-[64px] shrink-0 items-center justify-between border-b border-[#DDDCD7] bg-white px-4 md:px-6"><WorkspaceIdentity displayName={session?.name || "Doctor"} subtitle="Doctor Workspace" className="mr-5 hidden w-[190px] md:block" /><div className="max-w-2xl flex-1"><SearchBar placeholder="Search patients, records..." className="h-11 bg-[#FAF9F6]" /></div>
    <div className="ml-4 flex items-center gap-1"><NotificationCenter role="doctor" /><IconButton variant="ghost" size="md" aria-label="Open messages"><MessageSquare className="h-[18px] w-[18px]" /></IconButton><IconButton variant="ghost" size="md" aria-label="Open settings" onClick={() => router.push("/doctor/settings")}><Settings className="h-[18px] w-[18px]" /></IconButton><span className="mx-2 hidden h-7 w-px bg-[#DDDCD7] sm:block" />
      <div className="relative"><button onClick={() => setOpen(!open)} className="flex items-center gap-2 rounded-[9px] p-1.5 hover:bg-[#F8F7F3]"><Avatar src={session?.image || "/demo/avatars/doctors/sarah-jenkins.jpg"} name={session?.name || "Doctor"} size="md" /><span className="hidden text-left lg:block"><span className="block text-[12px] font-semibold">{session?.name || "Doctor"}</span><span className="block text-[10px] text-[#68645C]">Doctor Workspace</span></span><ChevronDown className="h-3.5 w-3.5 text-[#68645C]" /></button>{open && <div className="absolute right-0 top-full z-50 mt-2 w-52 rounded-[10px] border border-[#C8CAC5] bg-white py-1 shadow-lg"><button onClick={() => { setOpen(false); router.push("/doctor/profile"); }} className="flex w-full items-center gap-3 px-3 py-2 text-[12px] hover:bg-[#F8F7F3]"><User className="h-4 w-4" />Profile</button><button onClick={() => { setOpen(false); router.push("/doctor/settings"); }} className="flex w-full items-center gap-3 px-3 py-2 text-[12px] hover:bg-[#F8F7F3]"><Settings className="h-4 w-4" />Settings</button><div className="my-1 border-t border-[#E9E4DA]" /><button onClick={() => { logout(); router.push("/login"); }} className="flex w-full items-center gap-3 px-3 py-2 text-[12px] text-[#C93635] hover:bg-[#FFF2F1]"><LogOut className="h-4 w-4" />Sign Out</button></div>}</div>
    </div></header>;
}
