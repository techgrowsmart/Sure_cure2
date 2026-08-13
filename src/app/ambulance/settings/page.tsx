"use client";

import { useRouter } from "next/navigation";
import { User, Bell, Shield, LogOut, ChevronRight } from "lucide-react";
import { usePrototypeSession } from "@/lib/use-prototype-session";
import { ambulanceProviders } from "@/data/demo/ambulance";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import { logout } from "@/lib/prototype-auth";

export default function AmbulanceSettingsPage() {
  const router = useRouter();
  const session = usePrototypeSession();
  const provider = ambulanceProviders.find((p) => p.name === session?.name) ?? ambulanceProviders[0];

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const settingsSections = [
    {
      title: "Provider Account",
      items: [
        { icon: User, label: "Provider Profile", description: "Update provider information" },
        { icon: Bell, label: "Dispatch Notifications", description: "Configure alert settings" },
      ],
    },
    {
      title: "Operations",
      items: [
        { icon: Bell, label: "Emergency Preferences", description: "Manage emergency response settings" },
        { icon: Shield, label: "Coverage Preferences", description: "Configure service area settings" },
      ],
    },
  ];

  return (
    <div className="p-6">
      <PageHeader title="Settings" description="Manage your provider account and preferences" />

      <Panel padding="lg" className="mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-[#DCE9E6] rounded-full flex items-center justify-center">
            <User className="w-[32px] h-[32px] text-[#173F38]" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-[#141716]">{provider?.name ?? "Ambulance Provider"}</h2>
            <p className="text-[13px] text-[#57544E]">Emergency Transport Provider</p>
            <p className="text-[12px] text-[#68645C]">{session?.email ?? "—"}</p>
          </div>
          <Button variant="outline" size="sm" className="ml-auto" disabled>
            Edit Profile
          </Button>
        </div>
      </Panel>

      {settingsSections.map((section) => (
        <div key={section.title} className="mb-6">
          <h3 className="text-[15px] font-semibold text-[#141716] mb-4">{section.title}</h3>
          <Panel padding="none">
            {section.items.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  className="w-full flex items-center gap-4 p-4 hover:bg-[#F8F7F3] transition-colors text-left border-b border-[#E9E4DA] last:border-b-0 disabled:opacity-50"
                  disabled
                >
                  <div className="w-10 h-10 bg-[#DCE9E6] rounded-[10px] flex items-center justify-center flex-shrink-0">
                    <Icon className="w-[18px] h-[18px] text-[#173F38]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-[#141716] text-[15px]">{item.label}</div>
                    <div className="text-[13px] text-[#68645C]">{item.description}</div>
                  </div>
                  <ChevronRight className="w-[18px] h-[18px] text-[#C8CAC5] flex-shrink-0" />
                </button>
              );
            })}
          </Panel>
        </div>
      ))}

      <div className="mt-6">
        <h3 className="text-[15px] font-semibold text-[#141716] mb-4">Account Actions</h3>
        <Panel padding="lg">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-[#141716] text-[15px]">Sign Out</h4>
              <p className="text-[13px] text-[#68645C]">Sign out of your account</p>
            </div>
            <Button variant="danger" size="sm" onClick={handleLogout}>
              <LogOut className="w-[14px] h-[14px] mr-2" />
              Sign Out
            </Button>
          </div>
        </Panel>
      </div>
    </div>
  );
}
