import Image from "next/image";
import { cn } from "@/lib/utils";

const sizes = {
  sm: { frame: "h-8 w-8", image: "scale-[1.35]", name: "text-[16px]" },
  md: { frame: "h-10 w-10", image: "scale-[1.35]", name: "text-[18px]" },
  lg: { frame: "h-12 w-12", image: "scale-[1.35]", name: "text-[28px]" },
} as const;

export default function BrandLogo({
  size = "sm",
  showName = true,
  inverse = false,
  subtitle,
  compactOnMobile = false,
  className,
}: {
  size?: keyof typeof sizes;
  showName?: boolean;
  inverse?: boolean;
  subtitle?: string;
  compactOnMobile?: boolean;
  className?: string;
}) {
  const styles = sizes[size];

  return (
    <span className={cn("inline-flex min-w-0 items-center gap-2", className)}>
      <span
        className={cn(
          "relative shrink-0 overflow-hidden rounded-[10px]",
          styles.frame,
          inverse && "bg-white/95",
        )}
      >
        <Image
          src="/brand/surecure logo.png"
          alt=""
          fill
          priority
          sizes={size === "lg" ? "48px" : size === "md" ? "40px" : "32px"}
          className={cn("object-contain", styles.image)}
        />
      </span>
      {showName && (
        <span className={cn("min-w-0 leading-none", compactOnMobile && "hidden md:block")}>
          <span className={cn("block font-semibold tracking-[-0.025em]", styles.name, inverse ? "text-white" : "text-[#173F38]")}>SureCure</span>
          {subtitle && <span className={cn("mt-1 block text-[9px] uppercase tracking-[0.14em]", inverse ? "text-white/55" : "text-[#8A8780]")}>{subtitle}</span>}
        </span>
      )}
    </span>
  );
}
