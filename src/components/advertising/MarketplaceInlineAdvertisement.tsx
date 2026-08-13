import { advertisingSettings, marketplaceAdInterval } from "@/config/advertising";
import GlobalAdvertisementSlot from "./GlobalAdvertisementSlot";

export default function MarketplaceInlineAdvertisement({ itemIndex, categoryTag }: { itemIndex: number; categoryTag: string }) {
  const interval = marketplaceAdInterval();
  if (!advertisingSettings.enabled || (itemIndex + 1) % interval !== 0) return null;
  const slotIndex = Math.floor((itemIndex + 1) / interval) - 1;
  if (slotIndex >= advertisingSettings.maximumInlineAdsPerSection) return null;
  return <GlobalAdvertisementSlot placement="marketplace-inline" categoryTag={categoryTag} slotIndex={slotIndex} className="col-span-full" />;
}
