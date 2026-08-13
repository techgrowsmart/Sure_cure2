import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface PageHeaderProps {
  title: string;
  description?: string;
  eyebrow?: string;
  actions?: ReactNode;
  className?: string;
}

export default function PageHeader({ title, description, eyebrow, actions, className }: PageHeaderProps) {
  return (
    <div className={cn("mb-8", className)}>
      <div className="flex items-start justify-between gap-6">
        <div className="flex-1 min-w-0">
          {eyebrow && (
            <p className="text-[12px] font-medium text-[#68645C] uppercase tracking-wider mb-2">
              {eyebrow}
            </p>
          )}
          <h1 className="text-[28px] font-semibold text-[#141716] leading-[36px] mb-2">
            {title}
          </h1>
          {description && (
            <p className="text-[14px] text-[#57544E] leading-[22px] max-w-2xl">
              {description}
            </p>
          )}
        </div>
        {actions && (
          <div className="flex items-center gap-3 flex-shrink-0">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
