"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface AutoHorizontalCarouselProps {
  children: ReactNode;
  direction?: "left" | "right";
  speed?: number; // seconds per full cycle
  pauseOnHover?: boolean;
  pauseOnFocus?: boolean;
  className?: string;
  gap?: number; // Tailwind gap value in rem? We'll use gap-4 by default
}

export default function AutoHorizontalCarousel({
  children,
  direction = "left",
  speed = 32,
  pauseOnHover = true,
  pauseOnFocus = true,
  className = "",
}: AutoHorizontalCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false
  );
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 },
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const handleScroll = (dir: "left" | "right") => {
    if (!containerRef.current) return;
    const width = containerRef.current.clientWidth;
    containerRef.current.scrollBy({ left: dir === "left" ? -width * 0.75 : width * 0.75, behavior: "smooth" });
  };

  const shouldAutoMove = !reducedMotion && isVisible && !isPaused;

  return (
    <div
      ref={containerRef}
      className={`scrollbar-none group relative w-full max-w-full overflow-x-clip overflow-y-hidden max-md:overflow-x-auto ${reducedMotion ? "snap-x snap-mandatory" : ""} ${className}`}
      onMouseEnter={() => pauseOnHover && setIsPaused(true)}
      onMouseLeave={() => pauseOnHover && setIsPaused(false)}
      onFocus={() => pauseOnFocus && setIsPaused(true)}
      onBlur={() => pauseOnFocus && setIsPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Horizontal carousel"
    >
      <div
        ref={trackRef}
        className={`flex gap-4 ${reducedMotion ? "" : "w-max"}`}
        style={
          reducedMotion
            ? undefined
            : {
                animation: shouldAutoMove ? `marquee-${direction} ${speed}s linear infinite` : "none",
              }
        }
      >
        {children}
        {children}
      </div>
      <button
        type="button"
        onClick={() => handleScroll("left")}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 hidden h-8 w-8 items-center justify-center rounded-full border border-[#C8CAC5] bg-white/90 text-[#57544E] shadow-sm hover:bg-[#FAF9F6] group-hover:flex md:flex"
        aria-label="Previous"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => handleScroll("right")}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 hidden h-8 w-8 items-center justify-center rounded-full border border-[#C8CAC5] bg-white/90 text-[#57544E] shadow-sm hover:bg-[#FAF9F6] group-hover:flex md:flex"
        aria-label="Next"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
      <style jsx>{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
