"use client";

import { useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import type { AdPlacement } from "@/types/advertising";
import { getAdvertisementForSlot } from "@/lib/advertising/selectors";
import { trackAdEvent } from "@/services/thoughts/social";

const recorded = new Set<string>();

function recordImpression(adId: string, placement: AdPlacement) {
  const key = `${adId}:${placement}:impression`;
  if (recorded.has(key)) return;
  recorded.add(key);
  void trackAdEvent("impression", adId, placement);
}

function recordClick(adId: string, placement: AdPlacement) {
  void trackAdEvent("click", adId, placement);
}

export default function ThoughtsAdCard({
  placement,
  categoryTag,
  slotIndex = 0,
  className = "",
}: {
  placement: AdPlacement;
  categoryTag?: string;
  slotIndex?: number;
  className?: string;
}) {
  const bannerRef = useRef<HTMLDivElement | null>(null);
  const observed = useRef(false);

  const ad = getAdvertisementForSlot(placement, categoryTag, slotIndex);

  const observe = useCallback(
    (node: HTMLDivElement | null) => {
      bannerRef.current = node;
      if (!ad || !node || observed.current || typeof window === "undefined" || !("IntersectionObserver" in window)) {
        return;
      }
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              recordImpression(ad.id, placement);
              observed.current = true;
              observer.disconnect();
            }
          });
        },
        { threshold: 0.5 },
      );
      observer.observe(node);
    },
    [ad, placement],
  );

  if (!ad) return null;

  return (
    <div
      ref={observe}
      className={`relative overflow-hidden rounded-[16px] border border-[#D8D4CA] bg-[#F8F7F3] ${className}`}
      aria-label="Advertisement"
      role="complementary"
    >
      <div className="absolute right-2 top-2 z-10">
        <span className="rounded-full border border-white/70 bg-white/90 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#68645C] shadow-sm backdrop-blur">
          Advertisement
        </span>
      </div>
      <Link
        href={ad.targetUrl}
        target={ad.targetUrl.startsWith("/") ? undefined : "_blank"}
        rel={ad.targetUrl.startsWith("/") ? undefined : "noreferrer"}
        onClick={() => recordClick(ad.id, placement)}
        className="group block"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E9E4DA]">
          <Image
            src={ad.image}
            alt=""
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.015]"
            sizes="260px"
          />
        </div>
        <div className="p-3.5">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#68645C]">
            {ad.advertiser}
          </p>
          <h3
            className="mt-1 line-clamp-2 text-[13px] font-semibold leading-[1.3]"
            style={{ color: ad.textColor ?? "#141716" }}
          >
            {ad.headline}
          </h3>
          <p
            className="mt-1 line-clamp-2 text-[11px] leading-4"
            style={{ color: ad.textColor ? `${ad.textColor}CC` : "#57544E" }}
          >
            {ad.body}
          </p>
          {ad.targetUrl && (
            <span
              className="mt-3 inline-flex items-center gap-1 rounded-[10px] px-3 py-1.5 text-[10px] font-semibold"
              style={{
                backgroundColor: ad.accentColor ?? "#173F38",
                color: "#fff",
              }}
            >
              {ad.cta} <ExternalLink className="h-3 w-3" />
            </span>
          )}
        </div>
      </Link>
    </div>
  );
}
