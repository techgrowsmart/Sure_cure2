/**
 * SureCure third-party advertising model.
 * Advertisements are clearly separated from SureCure Spotlight (organic/paid
 * provider promotion) and must not use sensitive health data for targeting.
 */

export type AdPlacement =
  | "home-top"
  | "home-spotlight"
  | "home-between-lanes"
  | "marketplace-inline"
  | "marketplace-footer"
  | "search-inline"
  | "thoughts-left-rail"
  | "thoughts-left-secondary"
  | "thoughts-right-rail"
  | "thoughts-right-secondary"
  | "thoughts-inline"
  | "thoughts-mobile-inline";

export type AdStatus = "draft" | "active" | "paused" | "expired" | "rejected";

export interface ThirdPartyAd {
  id: string;
  advertiser: string;
  headline: string;
  body: string;
  cta: string;
  targetUrl: string;
  image: string;
  bgColor?: string;
  textColor?: string;
  accentColor?: string;
  placements: AdPlacement[];
  /** Optional non-sensitive category context (e.g. "wellness", "pharmacy") */
  categoryTag?: string;
  status: AdStatus;
  startsAt: string;
  endsAt: string;
  priority: number;
  impressions: number;
  clicks: number;
}

export interface AdImpressionEvent {
  adId: string;
  placement: AdPlacement;
  occurredAt: string;
  sessionId?: string;
}

export interface AdClickEvent {
  adId: string;
  placement: AdPlacement;
  occurredAt: string;
  sessionId?: string;
}
