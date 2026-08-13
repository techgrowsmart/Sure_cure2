"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Heart, Users, Package, Calendar, Clock, Activity, Settings, User } from "lucide-react";
import { cn } from "@/lib/utils";
import SidebarBrand from "@/components/shared/SidebarBrand";
import { getSpotlightNavigationItem } from "@/lib/navigation/spotlight-navigation";

const spotlight = getSpotlightNavigationItem("medical-representative");

const navItems = [
  {
    section: "GROWTH",
    items: [spotlight],
  },
  {
    section: "WORKSPACE",
    items: [
      { href: "/medical-representative/dashboard", label: "Dashboard", icon: Heart },
      { href: "/medical-representative/profile", label: "Profile", icon: User },
      { href: "/medical-representative/contacts", label: "Healthcare Contacts", icon: Users },
      { href: "/medical-representative/products", label: "Products", icon: Package },
    ],
  },
  {
    section: "FIELD ACTIVITY",
    items: [
      { href: "/medical-representative/visits", label: "Visits", icon: Calendar },
      { href: "/medical-representative/follow-ups", label: "Follow-ups", icon: Clock },
      { href: "/medical-representative/activity", label: "Activity", icon: Activity },
    ],
  },
];

export default function MedicalRepSidebar() {
  const pathname = usePathname();

  return (
    <aside className="app-role-sidebar flex w-14 shrink-0 flex-col border-r border-[#DDDCD7] bg-[#F7F6F1] md:w-[var(--medical-rep-sidebar-width)]">
      <SidebarBrand href="/medical-representative/dashboard" />

      <nav className="app-sidebar-nav hidden flex-1 px-3 py-5 md:block">
        {navItems.map((section) => (
          <div key={section.section} className="mb-5">
            <h3 className="text-[11px] font-semibold text-[#68645C] px-3 mb-2 tracking-wider uppercase">
              {section.section}
            </h3>
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                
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

      <div className="hidden p-3 border-t border-[#E9E4DA] space-y-1 md:block">
        <Link
          href="/medical-representative/settings"
          className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-md text-[13px] font-medium transition-all duration-150 ease-out",
            pathname === "/medical-representative/settings"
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
