"use client";

import Link from "next/link";
import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "soft";
  size?: "sm" | "md" | "lg";
  href?: string;
  target?: string;
  rel?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", href, target, rel, onClick, children, type = "button", ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-150 ease-out focus:outline-none focus:ring-2 focus:ring-[#173F38] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:translate-y-px";
    
    const variants = {
      primary: "bg-[#173F38] text-white border border-[#173F38] hover:bg-[#204B43] hover:border-[#204B43] shadow-sm",
      secondary: "bg-[#E9E4DA] text-[#141716] border border-[#E9E4DA] hover:bg-[#E5DED0] hover:border-[#E5DED0]",
      outline: "bg-transparent text-[#141716] border border-[#C8CAC5] hover:bg-[#F8F7F3] hover:border-[#C8CAC5]",
      ghost: "bg-transparent text-[#57544E] border-transparent hover:bg-[#E9E4DA] hover:text-[#141716]",
      danger: "bg-[#C93635] text-white border border-[#C93635] hover:bg-[#CF3333] hover:border-[#CF3333] shadow-sm",
      soft: "bg-[#DCE9E6] text-[#173F38] border border-[#DCE9E6] hover:bg-[#C7E8E1] hover:border-[#C7E8E1]",
    };
    
    const sizes = {
      sm: "h-[34px] px-3 text-[13px] rounded-[8px]",
      md: "h-[40px] px-4 text-[14px] rounded-[10px]",
      lg: "h-[44px] px-5 text-[14px] rounded-[10px]",
    };
    
    const styles = cn(baseStyles, variants[variant], sizes[size], className);

    if (href && !props.disabled) {
      return (
        <Link href={href} target={target} rel={rel} className={styles} aria-label={props["aria-label"]}>
          {children}
        </Link>
      );
    }

    if (!onClick && type !== "submit") return null;

    return (
      <button
        ref={ref}
        type={type}
        className={styles}
        onClick={onClick}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
