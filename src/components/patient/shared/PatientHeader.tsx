"use client";

import PatientAccountMenu from "@/components/patient/account/PatientAccountMenu";
import PatientLocationControl from "@/components/patient/location/PatientLocationControl";
import GlobalHealthcareSearch from "@/components/shared/search/GlobalHealthcareSearch";
import NotificationCenter from "@/components/shared/notifications/NotificationCenter";

export default function PatientHeader() {
  return (
    <header className="h-[64px] bg-white border-b border-[#C8CAC5] flex items-center justify-between px-5">
      {/* Left: Location */}
      <PatientLocationControl />

      {/* Center: Search */}
      <div className="flex-1 max-w-lg mx-6">
        <GlobalHealthcareSearch />
      </div>

      {/* Right: Notifications and Account */}
      <div className="flex items-center gap-2">
        <NotificationCenter role="patient" />
        <PatientAccountMenu />
      </div>
    </header>
  );
}
