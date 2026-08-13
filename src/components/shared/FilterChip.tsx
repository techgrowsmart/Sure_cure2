import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface FilterChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  size?: "sm" | "md";
}

const FilterChip = forwardRef<HTMLButtonElement, FilterChipProps>(
  ({ className, active = false, size = "md", children, ...props }, ref) => {
    const sizes = {
      sm: "px-3 py-1.5 text-[12px]",
      md: "px-3.5 py-2 text-[13px]",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center font-medium transition-all duration-150 ease-out focus:outline-none focus:ring-2 focus:ring-[#173F38] focus:ring-offset-2",
          sizes[size],
          active
            ? "bg-[#173F38] text-white border border-[#173F38] rounded-md"
            : "bg-white text-[#57544E] border border-[#C8CAC5] hover:bg-[#F8F7F3] hover:border-[#C8CAC5] rounded-md",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

FilterChip.displayName = "FilterChip";

export default FilterChip;
