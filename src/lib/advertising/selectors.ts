import { ThirdPartyAd, AdPlacement } from "@/types/advertising";
import { demoAdvertisements } from "@/data/demo/advertisements";

function isActive(ad: ThirdPartyAd, now = new Date().toISOString()): boolean {
  return ad.status === "active" && new Date(ad.startsAt) <= new Date(now) && new Date(ad.endsAt) > new Date(now);
}

export function getActiveAdvertisements(
  placement: AdPlacement,
  categoryTag?: string,
  now = new Date().toISOString(),
): ThirdPartyAd[] {
  const matching = demoAdvertisements.filter(
    (ad) =>
      isActive(ad, now) &&
      ad.placements.includes(placement) &&
      (!categoryTag || !ad.categoryTag || ad.categoryTag === categoryTag),
  );
  return matching.sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
}

export function getActiveAdvertisement(
  placement: AdPlacement,
  categoryTag?: string,
  now = new Date().toISOString(),
): ThirdPartyAd | undefined {
  return getActiveAdvertisements(placement, categoryTag, now)[0];
}

export function getAdvertisementForSlot(placement: AdPlacement, categoryTag: string | undefined, slotIndex = 0) {
  const all = getActiveAdvertisements(placement);
  const contextual = categoryTag ? all.filter((ad) => ad.categoryTag === categoryTag) : [];
  const pool = contextual.length ? [...contextual, ...all.filter((ad) => ad.categoryTag !== categoryTag)] : all;
  return pool.length ? pool[Math.abs(slotIndex) % pool.length] : undefined;
}
