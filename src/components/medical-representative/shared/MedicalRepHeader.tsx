"use client";

import { useState } from "react";
import { User, Settings, LogOut, ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { logout } from "@/lib/prototype-auth";
import { usePrototypeSession } from "@/lib/use-prototype-session";
import Avatar from "@/components/shared/Avatar";
import SearchBar from "@/components/shared/SearchBar";
import NotificationCenter from "@/components/shared/notifications/NotificationCenter";
import WorkspaceIdentity from "@/components/shared/WorkspaceIdentity";

export default function MedicalRepHeader() {
  const router = useRouter();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const session = usePrototypeSession();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <header className="h-[64px] bg-white border-b border-[#C8CAC5] flex items-center justify-between px-5">
      <WorkspaceIdentity displayName={session?.name || "Medical Representative"} subtitle="Medical Representative Workspace" className="hidden w-[210px] md:block" />

      <div className="flex-1 max-w-lg mx-6">
        <SearchBar placeholder="Search contacts, products, visits..." />
      </div>

      <div className="flex items-center gap-2">
        <NotificationCenter role="medical-representative" />

        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 p-1.5 rounded-md hover:bg-[#F8F7F3] transition-colors"
          >
            <Avatar src={session?.image} name={session?.name || "Rep"} size="sm" />
            <ChevronDown className="w-[14px] h-[14px] text-[#57544E]" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-[10px] shadow-md border border-[#C8CAC5] py-1 z-50">
              <div className="px-3 py-2 border-b border-[#E9E4DA]">
                <p className="text-[13px] font-medium text-[#141716]">{session?.name}</p>
                <p className="text-[11px] text-[#68645C]">{session?.role}</p>
              </div>

              <button
                onClick={() => {
                  setShowProfileMenu(false);
                  router.push("/medical-representative/profile");
                }}
                className="w-full flex items-center gap-3 px-3 py-2 text-[13px] text-[#57544E] hover:bg-[#F8F7F3] transition-colors"
              >
                <User className="w-[16px] h-[16px]" />
                <span>Profile</span>
              </button>

              <button
                onClick={() => {
                  setShowProfileMenu(false);
                  router.push("/medical-representative/settings");
                }}
                className="w-full flex items-center gap-3 px-3 py-2 text-[13px] text-[#57544E] hover:bg-[#F8F7F3] transition-colors"
              >
                <Settings className="w-[16px] h-[16px]" />
                <span>Settings</span>
              </button>

              <div className="border-t border-[#E9E4DA] my-1"></div>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2 text-[13px] text-[#C93635] hover:bg-[#FEE2E2] transition-colors"
              >
                <LogOut className="w-[16px] h-[16px]" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
