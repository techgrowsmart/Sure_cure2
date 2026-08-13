export const advertisingSettings = {
  enabled: true,
  patientMarketplaceEnabled: true,
  homeAfterEverySpotlight: true,
  marketplaceRowsBetweenAds: 2,
  marketplaceDesktopColumns: 3,
  maximumInlineAdsPerSection: 8,
} as const;

export function marketplaceAdInterval() {
  return advertisingSettings.marketplaceRowsBetweenAds * advertisingSettings.marketplaceDesktopColumns;
}
