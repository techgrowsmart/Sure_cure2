import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export default function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center py-16 px-6 text-center", className)}>
      {icon && (
        <div className="w-16 h-16 bg-[#E9E4DA] rounded-full flex items-center justify-center mb-6 text-[#68645C]">
          {icon}
        </div>
      )}
      <h3 className="text-[18px] font-semibold text-[#141716] mb-2">{title}</h3>
      {description && (
        <p className="text-[14px] text-[#57544E] max-w-sm mb-6">{description}</p>
      )}
      {action}
    </div>
  );
}
