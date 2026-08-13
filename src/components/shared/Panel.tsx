import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface PanelProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "primary" | "secondary" | "inset" | "data" | "emergency";
  padding?: "none" | "sm" | "md" | "lg";
}

const Panel = forwardRef<HTMLDivElement, PanelProps>(
  ({ className, variant = "primary", padding = "md", children, ...props }, ref) => {
    const variants = {
      primary: "bg-white border border-[#C8CAC5] shadow-sm",
      secondary: "bg-[#E9E4DA] border border-[#E9E4DA]",
      inset: "bg-[#DCE9E6] border-none",
      data: "bg-white border border-[#C8CAC5]",
      emergency: "bg-[#FEE2E2] border border-[#FCA5A5]",
    };

    const paddings = {
      none: "p-0",
      sm: "p-4",
      md: "p-6",
      lg: "p-8",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-[12px]",
          variants[variant],
          paddings[padding],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Panel.displayName = "Panel";

export default Panel;
