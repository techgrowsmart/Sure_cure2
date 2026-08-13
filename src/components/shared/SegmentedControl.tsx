"use client";

import { cn } from "@/lib/utils";

export interface SegmentedOption {
  value: string;
  label: string;
}

export interface SegmentedControlProps {
  options: SegmentedOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export default function SegmentedControl({ options, value, onChange, className }: SegmentedControlProps) {
  return (
    <div className={cn("inline-flex bg-[#E9E4DA] p-1 rounded-lg", className)}>
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            "px-3.5 py-2 text-[13px] font-medium rounded-md transition-all duration-150 ease-out focus:outline-none",
            value === option.value
              ? "bg-white text-[#141716] shadow-sm"
              : "text-[#57544E] hover:text-[#141716]"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
