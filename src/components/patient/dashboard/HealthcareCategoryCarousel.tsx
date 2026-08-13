"use client";

import Link from "next/link";
import { Stethoscope, Building2, TestTube, Pill, Ambulance, Droplet, Heart, Store, type LucideIcon } from "lucide-react";
import AutoMarqueeCarousel from "@/components/shared/carousel/AutoMarqueeCarousel";

const iconMap: Record<string, LucideIcon> = {
  stethoscope: Stethoscope,
  building: Building2,
  flask: TestTube,
  pill: Pill,
  ambulance: Ambulance,
  droplets: Droplet,
  paw: Heart,
  store: Store,
};

export interface HealthcareCategory {
  id: string;
  name: string;
  icon: string;
  count: number;
  href: string;
}

export default function HealthcareCategoryCarousel({ categories }: { categories: HealthcareCategory[] }) {
  return (
    <AutoMarqueeCarousel
      direction="left"
      duration={40}
      gap={16}
      ariaLabel="Healthcare categories"
      className="py-1"
    >
      {categories.map((category) => {
        const Icon = iconMap[category.icon];
        if (!Icon) return null;
        return (
          <Link
            key={category.id}
            href={category.href}
            className="group flex w-44 shrink-0 snap-start flex-col rounded-[14px] border border-[#C8CAC5] bg-white p-4 transition-[border-color,box-shadow,background-color] duration-150 ease-out hover:border-[#173F38] hover:bg-[#FAF9F6] hover:shadow-[0_4px_14px_rgba(23,63,56,0.05)]"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#DCE9E6] transition-colors group-hover:bg-[#D3E2DE]">
              <Icon className="h-[18px] w-[18px] text-[#173F38]" />
            </div>
            <h3 className="text-[13px] font-semibold text-[#141716]">{category.name}</h3>
            <p className="mt-1 text-[12px] text-[#68645C]">{category.count > 0 ? `${category.count} providers` : "Explore nearby"}</p>
          </Link>
        );
      })}
    </AutoMarqueeCarousel>
  );
}
