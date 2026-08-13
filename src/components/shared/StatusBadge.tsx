import { cn } from "@/lib/utils";

export type Status = "confirmed" | "requested" | "upcoming" | "completed" | "cancelled" | "emergency" | "pending" | "active" | "inactive" | "draft" | "final" | "archived";

export interface StatusBadgeProps {
  status: Status;
  className?: string;
  size?: "sm" | "md";
}

const statusStyles: Record<Status, { bg: string; text: string }> = {
  confirmed: { bg: "bg-[#DCE9E6]", text: "text-[#173F38]" },
  requested: { bg: "bg-[#FEF3C7]", text: "text-[#92400E]" },
  upcoming: { bg: "bg-[#DBEAFE]", text: "text-[#1E40AF]" },
  completed: { bg: "bg-[#D1FAE5]", text: "text-[#065F46]" },
  cancelled: { bg: "bg-[#FEE2E2]", text: "text-[#991B1B]" },
  emergency: { bg: "bg-[#FEE2E2]", text: "text-[#C93635]" },
  pending: { bg: "bg-[#FEF3C7]", text: "text-[#92400E]" },
  active: { bg: "bg-[#DCE9E6]", text: "text-[#173F38]" },
  inactive: { bg: "bg-[#E9E4DA]", text: "text-[#68645C]" },
  draft: { bg: "bg-[#E9E4DA]", text: "text-[#68645C]" },
  final: { bg: "bg-[#D1FAE5]", text: "text-[#065F46]" },
  archived: { bg: "bg-[#E9E4DA]", text: "text-[#68645C]" },
};

const StatusBadge = ({ status, className, size = "md" }: StatusBadgeProps) => {
  const styles = statusStyles[status] ?? statusStyles.inactive;
  const sizes = {
    sm: "px-2 py-0.5 text-[11px]",
    md: "px-2.5 py-1 text-[12px]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md font-medium",
        styles.bg,
        styles.text,
        sizes[size],
        className
      )}
    >
      {status ? status.charAt(0).toUpperCase() + status.slice(1) : "Unknown"}
    </span>
  );
};

export default StatusBadge;
