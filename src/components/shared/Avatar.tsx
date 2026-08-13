"use client";

import { forwardRef, useState } from "react";
import Image from "next/image";
import { User } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
  className?: string;
}

const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  ({ src, alt, name, size = "md", className }, ref) => {
    const [hasError, setHasError] = useState(false);

    const sizes = {
      xs: 24,
      sm: 32,
      md: 40,
      lg: 48,
      xl: 64,
      "2xl": 96,
    };

    const sizeClasses = {
      xs: "w-[24px] h-[24px] text-[11px]",
      sm: "w-[32px] h-[32px] text-[12px]",
      md: "w-[40px] h-[40px] text-[14px]",
      lg: "w-[48px] h-[48px] text-[16px]",
      xl: "w-[64px] h-[64px] text-[20px]",
      "2xl": "w-[96px] h-[96px] text-[24px]",
    };

    const initials = name
      ? name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase()
          .slice(0, 2)
      : "";

    return (
      <div
        ref={ref}
        className={cn(
          "relative rounded-full flex items-center justify-center overflow-hidden bg-[#E9E4DA] text-[#173F38] font-medium flex-shrink-0",
          sizeClasses[size],
          className
        )}
      >
        {src && !hasError ? (
          <Image
            src={src}
            alt={alt || name || "Avatar"}
            width={sizes[size]}
            height={sizes[size]}
            className="w-full h-full object-cover"
            onError={() => setHasError(true)}
          />
        ) : initials ? (
          <span>{initials}</span>
        ) : (
          <User className={cn(
            "w-1/2 h-1/2 opacity-60",
            size === "xs" ? "w-3 h-3" : size === "sm" ? "w-4 h-4" : size === "md" ? "w-5 h-5" : "w-6 h-6"
          )} />
        )}
      </div>
    );
  }
);

Avatar.displayName = "Avatar";

export default Avatar;
