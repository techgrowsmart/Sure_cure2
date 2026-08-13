"use client";

import { useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import type { ThirdPartyAd, AdPlacement } from "@/types/advertising";

const recorded = new Set<string>();

function recordImpression(adId: string, placement: AdPlacement) {
  if (typeof window === "undefined") return;
  const key = `${adId}:${placement}:impression`;
  if (recorded.has(key)) return;
  recorded.add(key);
  console.log("Ad impression", { adId, placement, occurredAt: new Date().toISOString() });
}

function recordClick(adId: string, placement: AdPlacement) {
  if (typeof window === "undefined") return;
  console.log("Ad click", { adId, placement, occurredAt: new Date().toISOString() });
}

export default function AdvertisementBanner({
  ad,
  placement,
}: {
  ad: ThirdPartyAd;
  placement: AdPlacement;
}) {
  const bannerRef = useRef<HTMLDivElement>(null);
  const observed = useRef(false);

  const observe = useCallback(
    (node: HTMLDivElement | null) => {
      bannerRef.current = node;
      if (!node || observed.current || typeof window === "undefined" || !("IntersectionObserver" in window)) {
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
    [ad.id, placement],
  );

  return (
    <div
      ref={observe}
      className="relative mb-8 min-w-0 overflow-hidden rounded-[22px] border border-[#D8D4CA] bg-[#F8F7F3] shadow-[0_10px_34px_rgba(23,63,56,0.08)]"
      aria-label="Advertisement"
      role="complementary"
    >
      <div className="absolute right-3 top-3 z-20">
        <span className="rounded-full border border-white/70 bg-white/90 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#68645C] shadow-sm backdrop-blur">
          Advertisement
        </span>
      </div>
      <Link
        href={ad.targetUrl}
        target={ad.targetUrl.startsWith("/") ? undefined : "_blank"}
        rel={ad.targetUrl.startsWith("/") ? undefined : "noreferrer"}
        onClick={() => recordClick(ad.id, placement)}
        className="group relative block min-h-[190px] sm:min-h-[210px]"
      >
        <Image src={ad.image} alt="" fill className="object-cover transition-transform duration-500 group-hover:scale-[1.015]" sizes="(max-width: 1280px) 100vw, 900px" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FCFAF5] via-[#FCFAF5]/95 to-[#FCFAF5]/10 sm:via-[#FCFAF5]/88" />
        <div
          className="relative z-10 flex min-h-[190px] max-w-[72%] flex-col items-start justify-center px-5 py-7 sm:min-h-[210px] sm:max-w-[58%] sm:px-8"
        >
          <div>
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-[#68645C]">
              {ad.advertiser}
            </p>
            <h3
              className="max-w-xl text-[20px] font-semibold leading-[1.15] tracking-[-0.035em] sm:text-[27px]"
              style={{ color: ad.textColor ?? "#141716" }}
            >
              {ad.headline}
            </h3>
            <p className="mt-2 line-clamp-2 max-w-lg text-[11px] leading-5 sm:text-[13px]" style={{ color: ad.textColor ?? "#57544E" }}>
              {ad.body}
            </p>
          </div>
          <span
            className="mt-4 inline-flex items-center gap-1.5 rounded-[10px] px-4 py-2.5 text-[11px] font-semibold shadow-sm"
            style={{ backgroundColor: ad.accentColor ?? "#173F38", color: "#fff" }}
          >
            {ad.cta} <ExternalLink className="h-3.5 w-3.5" />
          </span>
        </div>
      </Link>
    </div>
  );
}
