import { Fragment, type ReactNode } from "react";
import { advertisingSettings, marketplaceAdInterval } from "@/config/advertising";
import GlobalAdvertisementSlot from "./GlobalAdvertisementSlot";

export default function MarketplaceAdGrid<T>({ items, getKey, renderItem, categoryTag, className = "grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3", itemsPerAd }: { items: T[]; getKey: (item: T) => string; renderItem: (item: T) => ReactNode; categoryTag: string; className?: string; itemsPerAd?: number }) {
  const interval = itemsPerAd ?? marketplaceAdInterval();
  return <div className={className}>{items.map((item, index) => {
    const currentAdIndex = Math.floor((index + 1) / interval) - 1;
    const insertAd = advertisingSettings.enabled && (index + 1) % interval === 0 && currentAdIndex < advertisingSettings.maximumInlineAdsPerSection;
    return <Fragment key={getKey(item)}>{renderItem(item)}{insertAd && <GlobalAdvertisementSlot placement="marketplace-inline" categoryTag={categoryTag} slotIndex={currentAdIndex} className="col-span-full" />}</Fragment>;
  })}</div>;
}
