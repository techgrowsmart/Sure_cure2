"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Heart, Building2, Users, Calendar, MessageSquare, Star, FileText, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import SidebarBrand from "@/components/shared/SidebarBrand";
import { getSpotlightNavigationItem } from "@/lib/navigation/spotlight-navigation";

const spotlight = getSpotlightNavigationItem("vendor");

const navItems = [
  {
    section: "WORKSPACE",
    items: [
      { href: "/vendor/dashboard", label: "Dashboard", icon: Heart },
      { href: "/vendor/facility", label: "Facility Overview", icon: Building2 },
      { href: "/vendor/services", label: "Services", icon: Calendar },
      { href: "/vendor/operations", label: "Operations", icon: Building2 },
    ],
  },
  {
    section: "GROWTH",
    items: [
      spotlight,
    ],
  },
  {
    section: "MANAGEMENT",
    items: [
      { href: "/vendor/departments", label: "Departments", icon: Building2 },
      { href: "/vendor/team", label: "Team", icon: Users },
      { href: "/vendor/enquiries", label: "Enquiries", icon: MessageSquare },
      { href: "/vendor/reviews", label: "Reviews", icon: Star },
    ],
  },
  {
    section: "COMPLIANCE",
    items: [
      { href: "/vendor/documents", label: "Documents", icon: FileText },
    ],
  },
];

export default function VendorSidebar() {
  const pathname = usePathname();

  return (
    <aside className="app-role-sidebar flex w-14 shrink-0 flex-col border-r border-[#DDDCD7] bg-[#F7F6F1] md:w-[var(--vendor-sidebar-width)]">
      <SidebarBrand href="/vendor/dashboard" />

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

      {/* Bottom Actions */}
      <div className="hidden p-3 border-t border-[#E9E4DA] space-y-1 md:block">
        <Link
          href="/vendor/settings"
          className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-md text-[13px] font-medium transition-all duration-150 ease-out",
            pathname === "/vendor/settings"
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
