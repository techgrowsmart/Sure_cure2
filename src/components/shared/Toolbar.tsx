import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface ToolbarProps {
  search?: ReactNode;
  filters?: ReactNode;
  actions?: ReactNode;
  itemCount?: number;
  itemLabel?: string;
  className?: string;
}

export default function Toolbar({ search, filters, actions, itemCount, itemLabel, className }: ToolbarProps) {
  return (
    <div className={cn("flex items-center justify-between gap-4 mb-6", className)}>
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {search}
        {filters}
      </div>
      <div className="flex items-center gap-4 flex-shrink-0">
        {itemCount !== undefined && (
          <span className="text-[13px] text-[#68645C] whitespace-nowrap">
            {itemCount} {itemLabel || "items"}
          </span>
        )}
        {actions}
      </div>
    </div>
  );
}
