"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: "sm" | "md" | "lg";
  variant?: "default" | "ghost" | "danger";
}

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, size = "md", variant = "default", onClick, type = "button", ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center rounded-lg transition-all duration-150 ease-out focus:outline-none focus:ring-2 focus:ring-[#173F38] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:translate-y-px";
    
    const variants = {
      default: "bg-[#E9E4DA] text-[#141716] hover:bg-[#E5DED0]",
      ghost: "bg-transparent text-[#57544E] hover:bg-[#E9E4DA] hover:text-[#141716]",
      danger: "bg-transparent text-[#C93635] hover:bg-[#FEE2E2]",
    };
    
    const sizes = {
      sm: "w-[32px] h-[32px]",
      md: "w-[36px] h-[36px]",
      lg: "w-[40px] h-[40px]",
    };
    
    if (!onClick && type !== "submit") return null;

    return (
      <button
        ref={ref}
        type={type}
      onClick={onClick}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);

IconButton.displayName = "IconButton";

export default IconButton;
