"use client";

import { ReactNode } from "react";
import AutoMarqueeCarousel from "@/components/shared/carousel/AutoMarqueeCarousel";

export interface SpotlightCarouselProps {
  children: ReactNode;
  direction?: "left" | "right";
  duration?: number;
  gap?: number;
  ariaLabel?: string;
  className?: string;
}

export default function SpotlightCarousel({
  children,
  direction = "right",
  duration = 50,
  gap = 20,
  ariaLabel = "Spotlight",
  className = "",
}: SpotlightCarouselProps) {
  return (
    <AutoMarqueeCarousel direction={direction} duration={duration} gap={gap} ariaLabel={ariaLabel} className={className}>
      {children}
    </AutoMarqueeCarousel>
  );
}
