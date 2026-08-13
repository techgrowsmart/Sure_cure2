import { advertisingSettings } from "@/config/advertising";
import { getAdvertisementForSlot } from "@/lib/advertising/selectors";
import type { AdPlacement } from "@/types/advertising";
import AdvertisementBanner from "./AdvertisementBanner";

export default function GlobalAdvertisementSlot({ placement, categoryTag, slotIndex = 0, className = "" }: { placement: AdPlacement; categoryTag?: string; slotIndex?: number; className?: string }) {
  if (!advertisingSettings.enabled || !advertisingSettings.patientMarketplaceEnabled) return null;
  const ad = getAdvertisementForSlot(placement, categoryTag, slotIndex);
  return ad ? <div className={className}><AdvertisementBanner ad={ad} placement={placement} /></div> : null;
}
