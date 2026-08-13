"use client";

import { forwardRef, useState, type InputHTMLAttributes } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SearchBarProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: boolean;
  shortcut?: string;
  navigateOnSubmit?: boolean;
}

const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(function SearchBar(
  { className, icon = true, shortcut, navigateOnSubmit = true, value, defaultValue, onChange, ...props }, ref,
) {
  const router = useRouter();
  const [internalValue, setInternalValue] = useState(String(defaultValue ?? ""));
  const currentValue = value === undefined ? internalValue : String(value);
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const query = currentValue.trim();
    if (navigateOnSubmit) router.push(`/search${query ? `?q=${encodeURIComponent(query)}` : ""}`);
  };
  return <form role="search" onSubmit={submit} className="relative">
    {icon && <Search className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#68645C]" />}
    <input ref={ref} value={currentValue} onChange={(event) => { if (value === undefined) setInternalValue(event.target.value); onChange?.(event); }} className={cn("h-[42px] w-full rounded-[10px] border border-[#C8CAC5] bg-[#FAF9F6] pl-10 pr-12 text-[14px] text-[#141716] outline-none transition-all duration-150 placeholder:text-[#68645C] focus:border-transparent focus:ring-2 focus:ring-[#173F38]", !icon && "pl-4", shortcut && "pr-24", className)} {...props} />
    <button type="submit" aria-label="Search SureCure" className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-[8px] bg-[#173F38] text-white transition-colors hover:bg-[#204B43]"><Search className="h-4 w-4" /></button>
    {shortcut && <span className="pointer-events-none absolute right-12 top-1/2 -translate-y-1/2 rounded bg-[#E9E4DA] px-2 py-1 text-[11px] font-medium text-[#68645C]">{shortcut}</span>}
  </form>;
});

SearchBar.displayName = "SearchBar";
export default SearchBar;
