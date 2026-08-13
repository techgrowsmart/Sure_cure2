"use client";

import { useEffect, useRef, useMemo, useState, type ReactNode, Children } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface AutoMarqueeCarouselProps {
  children: ReactNode;
  direction?: "left" | "right";
  duration?: number; // seconds for one full loop
  gap?: number; // px between cards and between original/clone sets
  ariaLabel?: string;
  className?: string;
}

export default function AutoMarqueeCarousel({
  children,
  direction = "left",
  duration = 45,
  gap = 20,
  ariaLabel = "Carousel",
  className = "",
}: AutoMarqueeCarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || !("IntersectionObserver" in window)) { queueMicrotask(() => setNearViewport(true)); return; }
    const observer = new IntersectionObserver(([entry]) => setNearViewport(entry.isIntersecting), { rootMargin: "240px 0px" });
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  const original = useMemo(() => {
    const items = Children.toArray(children);
    return items.map((child, i) => (
      <div
        key={`primary-${i}`}
        className="marquee-item shrink-0 snap-start"
        data-marquee-item
      >
        {child}
      </div>
    ));
  }, [children]);

  const clone = useMemo(() => {
    const items = Children.toArray(children);
    return items.map((child, i) => (
      <div
        key={`clone-${i}`}
        className="marquee-item marquee-clone shrink-0 snap-start"
        data-marquee-item
        aria-hidden="true"
        inert
      >
        {child}
      </div>
    ));
  }, [children]);

  const isLeft = direction === "left";

  const nudge = (sign: number) => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const items = track.querySelectorAll<HTMLElement>(".marquee-item:not(.marquee-clone)");
    if (items.length < 2) return;

    const step = items[1].offsetLeft - items[0].offsetLeft;

    // Prefer WAAPI nudge when CSS animation is active; otherwise scroll-snap fallback.
    const animations = track.getAnimations?.() ?? [];
    if (animations.length > 0) {
      const anim = animations[0] as Animation;
      const total = duration * 1000;
      const primarySet = track.querySelector<HTMLElement>(".marquee-set");
      const setWidth = primarySet ? primarySet.offsetWidth + gap : items.length * step;
      const delta = (step / setWidth) * total;
      const current = ((anim.currentTime as number) ?? 0) % total;
      let next = (current + sign * delta) % total;
      if (next < 0) next += total;
      anim.currentTime = next;
    } else {
      viewport.scrollBy({ left: sign * step, behavior: "smooth" });
    }
  };

  const setStyle = { gap: `${gap}px`, marginRight: `${gap}px` };

  return (
    <div className={`marquee-root group relative w-full min-w-0 max-w-full overflow-hidden ${className}`}>
      <div
        ref={viewportRef}
        className="marquee-viewport relative w-full min-w-0"
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
      >
        <div
          ref={trackRef}
          className={`marquee-track flex w-max will-change-transform backface-hidden ${
            isLeft ? "marquee-left" : "marquee-right"
          }`}
          style={{ animationDuration: `${duration}s`, animationPlayState: nearViewport ? undefined : "paused" }}
        >
          <div className="marquee-set flex shrink-0" data-marquee-set="primary" style={setStyle}>
            {original}
          </div>
          <div className="marquee-set flex shrink-0" data-marquee-set="clone" style={setStyle}>
            {clone}
          </div>
        </div>

        <div className="marquee-controls pointer-events-none absolute inset-0 hidden items-center justify-between md:flex">
          <button
            type="button"
            onClick={() => nudge(-1)}
            className="pointer-events-auto ml-2 flex h-9 w-9 items-center justify-center rounded-full border border-[#D6D4CE] bg-[#FDFCFA]/95 text-[#57544E] shadow-sm transition-colors hover:bg-[#F7F6F1] hover:text-[#141716] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173F38]/40 z-10"
            aria-label={`Previous ${ariaLabel}`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            className="pointer-events-auto mr-2 flex h-9 w-9 items-center justify-center rounded-full border border-[#D6D4CE] bg-[#FDFCFA]/95 text-[#57544E] shadow-sm transition-colors hover:bg-[#F7F6F1] hover:text-[#141716] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173F38]/40 z-10"
            aria-label={`Next ${ariaLabel}`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      <style jsx>{`
        @keyframes marquee-left {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes marquee-right {
          from { transform: translate3d(-50%, 0, 0); }
          to { transform: translate3d(0, 0, 0); }
        }
        .marquee-viewport {
          overflow: hidden;
          max-width: 100%;
          contain: layout paint;
        }
        .marquee-track {
          animation-name: var(--marquee-name);
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          backface-visibility: hidden;
        }
        .marquee-left {
          --marquee-name: marquee-left;
        }
        .marquee-right {
          --marquee-name: marquee-right;
        }
        .marquee-clone {
          pointer-events: none;
        }
        .marquee-viewport:hover .marquee-track,
        .marquee-viewport:focus-within .marquee-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce), (max-width: 768px) {
          .marquee-track {
            animation: none !important;
          }
          .marquee-viewport {
            overflow-x: auto;
            overflow-y: hidden;
            overscroll-behavior-x: contain;
            scroll-snap-type: x mandatory;
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          .marquee-viewport::-webkit-scrollbar {
            display: none;
          }
          .marquee-clone {
            pointer-events: none;
          }
        }
      `}</style>
    </div>
  );
}
