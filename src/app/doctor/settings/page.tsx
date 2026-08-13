"use client";

import { useRouter } from "next/navigation";
import { User, Bell, Clock, Shield, LogOut, ChevronRight } from "lucide-react";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import { logout } from "@/lib/prototype-auth";

import Avatar from "@/components/shared/Avatar";
import { demoData } from "@/data/demo";
import { cn } from "@/lib/utils";
import PublicWhatsAppSettings from "@/components/shared/contact/PublicWhatsAppSettings";

export default function DoctorSettingsPage() {
  const router = useRouter();
  const doctor = demoData.doctors[0];

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const settingsSections = [
    {
      title: "Clinical Practice",
      items: [
        { icon: User, label: "Digital Presence", description: "Public profile, headshot, and clinical bio" },
        { icon: Clock, label: "Consultation Rules", description: "Fees, shift timings, and visit types" },
        { icon: Bell, label: "Smart Notifications", description: "Emergency alerts and patient request pings" },
      ],
    },
    {
      title: "Governance & Privacy",
      items: [
        { icon: Shield, label: "Clinical Authorization", description: "License verification and hospital credentials" },
        { icon: Shield, label: "Patient Data Privacy", description: "Audit logs and medical history access control" },
      ],
    },
  ];

  return (
    <div className="p-6 max-w-4xl">
      <PageHeader
        title="Settings & Practice Management"
        description="Configure your clinical identity, consultation preferences, and security settings"
      />

      {/* Profile Card */}
      <Panel padding="lg" className="mb-10 bg-[#F8F7F3] border-l-4 border-l-[#173F38]">
        <div className="flex items-center gap-6">
          <Avatar src={doctor.image} name={doctor.name} size="xl" className="ring-4 ring-white shadow-md" />
          <div className="flex-1">
            <h2 className="text-[20px] font-black text-[#141716] leading-none mb-1">{doctor.name}</h2>
            <p className="text-[13px] text-[#173F38] font-bold uppercase tracking-wider mb-2">{doctor.specialty} • {doctor.facility}</p>
            <p className="text-[12px] text-[#68645C] font-medium">Verified License: MCI-2009-45678</p>
          </div>
          <Button variant="outline" size="sm" className="px-6 font-bold" href="/doctor/profile">
            Edit Profile
          </Button>
        </div>
      </Panel>

      <PublicWhatsAppSettings storageKey="surecure:doctor:public-whatsapp" initialNumber={doctor.whatsappContact?.whatsappNumber} />

      {/* Settings Sections */}
      <div className="space-y-10">
        {settingsSections.map((section) => (
          <div key={section.title}>
            <h3 className="text-[14px] font-bold text-[#68645C] mb-4 uppercase tracking-[0.2em]">{section.title}</h3>
            <div className="bg-white rounded-[16px] border border-[#C8CAC5] overflow-hidden shadow-sm">
              {section.items.map((item, index) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    className={cn(
                      "w-full flex items-center gap-4 p-5 hover:bg-[#F8F7F3] transition-colors text-left group",
                      index !== section.items.length - 1 && "border-b border-[#E9E4DA]"
                    )}
                  >
                    <div className="w-11 h-11 bg-[#DCE9E6] rounded-[12px] flex items-center justify-center flex-shrink-0 group-hover:bg-[#173F38] transition-colors">
                      <Icon className="w-[20px] h-[20px] text-[#173F38] group-hover:text-white transition-colors" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-[#141716] text-[15px]">{item.label}</div>
                      <div className="text-[13px] text-[#68645C] font-medium mt-0.5">{item.description}</div>
                    </div>
                    <ChevronRight className="w-[18px] h-[18px] text-[#C8CAC5] group-hover:text-[#173F38] group-hover:translate-x-1 transition-all" />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Danger Zone */}
      <div className="mt-12 pt-8 border-t border-[#E9E4DA] space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-bold text-[#141716] text-[16px]">Secure Session</h4>
            <p className="text-[13px] text-[#68645C]">Logout from all clinical devices and clear session data.</p>
          </div>
          <Button variant="danger" size="md" className="px-8 font-black uppercase tracking-widest h-12" onClick={handleLogout}>
            <LogOut className="w-[14px] h-[14px] mr-2" />
            End Session
          </Button>
        </div>
      </div>
    </div>
  );
}
