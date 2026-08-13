"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { User, LogOut, ChevronRight } from "lucide-react";
import { logout } from "@/lib/prototype-auth";
import { usePrototypeSession } from "@/lib/use-prototype-session";
import Avatar from "@/components/shared/Avatar";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
export default function MedicalRepSettingsPage() {
  const router = useRouter();
  const session = usePrototypeSession();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <div className="p-6">
      <PageHeader title="Settings" description="Manage your account and preferences" />

      <Panel padding="lg" className="mb-6">
        <div className="flex items-center gap-4">
          <Avatar src={session?.image} name={session?.name} size="lg" />
          <div>
            <h2 className="text-[18px] font-semibold text-[#141716]">{session?.name}</h2>
            <p className="text-[13px] text-[#57544E]">Medical Representative</p>
            <p className="text-[12px] text-[#68645C]">{session?.email}</p>
          </div>
        </div>
      </Panel>

      <div className="space-y-4">
        <Link
          href="/medical-representative/profile"
          className="flex items-center justify-between rounded-[12px] border border-[#DDDCD7] bg-white p-4 transition hover:bg-[#F8F7F3]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-[9px] bg-[#DCE9E6] text-[#173F38]">
              <User className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[14px] font-medium text-[#141716]">Profile</p>
              <p className="text-[12px] text-[#68645C]">Edit your public Medical Representative profile</p>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 text-[#8A8780]" />
        </Link>

        <Panel padding="lg">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-[#141716] text-[15px]">Sign Out</h4>
              <p className="text-[13px] text-[#68645C]">Sign out of your account</p>
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-[#C93635]/10 px-4 text-[13px] font-semibold text-[#C93635] transition hover:bg-[#C93635]/15"
            >
              <LogOut className="w-[14px] h-[14px]" />
              Sign Out
            </button>
          </div>
        </Panel>
      </div>
    </div>
  );
}
