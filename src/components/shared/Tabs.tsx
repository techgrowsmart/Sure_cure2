"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export interface Tab {
  id: string;
  label: string;
  content?: React.ReactNode;
}

export interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
  variant?: "underline" | "segmented";
  className?: string;
  contentClassName?: string;
}

export default function Tabs({ tabs, defaultTab, variant = "underline", className, contentClassName }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  const activeIndex = tabs.findIndex(tab => tab.id === activeTab);

  return (
    <div className={cn("w-full", className)}>
      <div
        className={cn(
          "flex",
          variant === "underline" && "border-b border-[#C8CAC5]",
          variant === "segmented" && "bg-[#E9E4DA] p-1 rounded-lg inline-flex"
        )}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "px-4 py-2.5 text-[13px] font-medium transition-all duration-150 ease-out focus:outline-none",
              variant === "underline" && [
                "relative -mb-px",
                activeTab === tab.id
                  ? "text-[#173F38] border-b-2 border-[#173F38]"
                  : "text-[#57544E] hover:text-[#141716] border-b-2 border-transparent"
              ],
              variant === "segmented" && [
                "rounded-md",
                activeTab === tab.id
                  ? "bg-white text-[#141716] shadow-sm"
                  : "text-[#57544E] hover:text-[#141716]"
              ]
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {contentClassName && (
        <div className={cn("mt-6", contentClassName)}>
          {tabs.find(tab => tab.id === activeTab)?.content}
        </div>
      )}
    </div>
  );
}
