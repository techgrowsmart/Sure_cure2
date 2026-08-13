"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { User, LogOut, ChevronRight, Settings } from "lucide-react";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import { logout, getSession } from "@/lib/prototype-auth";

export default function VendorSettingsPage() {
  const router = useRouter();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [facility, setFacility] = useState<Record<string, any> | null>(null);
  const [loading, setLoading] = useState(true);
  const session = getSession();
  const userId = session?.email ?? "";

  useEffect(() => {
    fetch("/api/vendor/facility", { headers: { "X-SureCure-User-Id": userId }, cache: "no-store" })
      .then(async (res) => { if (!res.ok) throw new Error("Failed to load facility"); return res.json(); })
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .then((data: { entity: Record<string, any> }) => setFacility(data.entity))
      .catch(() => setFacility(null))
      .finally(() => setLoading(false));
  }, [userId]);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const settingsSections = [
    {
      title: "Facility Account",
      items: [
        { icon: User, label: "Facility Profile", description: "Update facility information", href: "/vendor/facility" },
      ],
    },
    {
      title: "Operations",
      items: [
        { icon: Settings, label: "Operations Preferences", description: "Manage operational settings", href: "/vendor/operations" },
      ],
    },
  ];

  return (
    <div className="p-6">
      <PageHeader
        title="Settings"
        description="Manage your facility account and preferences"
      />

      {loading || !facility ? (
        <Panel padding="lg" className="mb-6">
          <div className="text-[13px] text-[#68645C]">Loading facility…</div>
        </Panel>
      ) : (
        <Panel padding="lg" className="mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-[#DCE9E6] rounded-full flex items-center justify-center overflow-hidden">
              {facility.image ? (
                <Image src={facility.image} alt={facility.name} width={64} height={64} className="object-cover w-full h-full" />
              ) : (
                <User className="w-[32px] h-[32px] text-[#173F38]" />
              )}
            </div>
            <div>
              <h2 className="text-[18px] font-semibold text-[#141716]">{facility.name}</h2>
              <p className="text-[13px] text-[#57544E]">{facility.type ? facility.type.replace("-", " ") : "Facility"}</p>
              <p className="text-[12px] text-[#68645C]">{facility.phone ?? "No public contact set"}</p>
            </div>
            <Button variant="outline" size="sm" className="ml-auto" href="/vendor/facility">
              Edit Profile
            </Button>
          </div>
        </Panel>
      )}

      {settingsSections.map((section) => (
        <div key={section.title} className="mb-6">
          <h3 className="text-[15px] font-semibold text-[#141716] mb-4">{section.title}</h3>
          <Panel padding="none">
            {section.items.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={() => item.href ? router.push(item.href) : undefined}
                  className="w-full flex items-center gap-4 p-4 hover:bg-[#F8F7F3] transition-colors text-left border-b border-[#E9E4DA] last:border-b-0"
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
          <div className="flex items-center justify-between mb-4">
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
