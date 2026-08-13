"use client";

import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Heart, MapPin, Stethoscope, Building2, TestTube, Calendar, FileText, Bookmark, Settings, Heart as HeartIcon, Droplets } from "lucide-react";
import { cn } from "@/lib/utils";
import SOSButton from "@/components/shared/sos/SOSButton";
import { getProviderById } from "@/lib/providers/resolver";
import SidebarBrand from "@/components/shared/SidebarBrand";
import { getSidebarSectionForEntity } from "@/lib/navigation/entity-sidebar";

const navItems = [
  {
    section: "DISCOVERY",
    items: [
      { href: "/patient/dashboard", label: "Home", icon: Heart, from: "dashboard" },
      { href: "/patient/nearby", label: "Explore Nearby", icon: MapPin, from: "nearby" },
      { href: "/patient/doctors", label: "Doctors", icon: Stethoscope, from: "doctors" },
      { href: "/patient/hospitals", label: "Hospitals", icon: Building2, from: "hospitals" },
      { href: "/patient/labs", label: "Labs", icon: TestTube, from: "labs" },
      { href: "/patient/blood-banks", label: "Blood Banks", icon: Droplets, from: "blood-banks" },
      { href: "/patient/veterinary", label: "Pet & Vet Care", icon: HeartIcon, from: "veterinary" },
    ],
  },
  {
    section: "MY HEALTH",
    items: [
      { href: "/patient/appointments", label: "Appointments", icon: Calendar },
      { href: "/patient/reports", label: "Records / Reports", icon: FileText },
      { href: "/patient/saved-providers", label: "Saved Providers", icon: Bookmark, from: "saved-providers" },
    ],
  },
];

export default function PatientSidebar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const from = searchParams.get("from");
  const providerId = pathname.match(/^(?:\/patient\/(?:providers|facilities|pet-care)|\/providers)\/([^/]+)/)?.[1];
  const provider = providerId ? getProviderById(decodeURIComponent(providerId)) : null;
  const providerSection = getSidebarSectionForEntity(provider?.entityType);

  const isItemActive = (href: string, itemFrom?: string) => {
    if (pathname === href || (itemFrom && from === itemFrom)) return true;
    if (href === "/patient/veterinary" && (pathname.startsWith("/patient/veterinary") || pathname.startsWith("/patient/pet-care"))) return true;
    if (providerSection === href) return true;
    return pathname.startsWith(`${href}/`);
  };

  return (
    <aside className="app-role-sidebar flex w-14 shrink-0 flex-col border-r border-[#DDDCD7] bg-[#F7F6F1] md:w-[var(--patient-sidebar-width)]">
      <SidebarBrand href="/patient/dashboard" />

      {/* Navigation */}
      <nav className="app-sidebar-nav hidden flex-1 px-3 py-5 md:block">
        {navItems.map((section) => (
          <div key={section.section} className="mb-5">
            <h3 className="text-[11px] font-semibold text-[#68645C] px-3 mb-2 tracking-wider uppercase">
              {section.section}
            </h3>
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = isItemActive(item.href, item.from);
                
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2 rounded-md text-[13px] font-medium transition-all duration-150 ease-out",
                        isActive
                          ? "bg-[#173F38] text-white"
                          : "text-[#57544E] hover:bg-[#E9E4DA] hover:text-[#141716]"
                      )}
                    >
                      <Icon className="w-[18px] h-[18px]" />
                      <span className="flex-1">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="hidden p-3 border-t border-[#E9E4DA] space-y-1 md:block">
        <SOSButton compact />
        
        <Link
          href="/patient/settings"
          className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-md text-[13px] font-medium transition-all duration-150 ease-out",
            pathname === "/patient/settings"
              ? "bg-[#173F38] text-white"
              : "text-[#57544E] hover:bg-[#E9E4DA] hover:text-[#141716]"
          )}
        >
          <Settings className="w-[18px] h-[18px]" />
          <span>Settings</span>
        </Link>
      </div>
    </aside>
  );
}
