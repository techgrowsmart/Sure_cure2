export type SpotlightSubjectType = "doctor" | "veterinarian" | "vendor";

export type SpotlightStatus = "draft" | "pending-payment" | "active" | "paused" | "expired" | "cancelled";

export type SpotlightBillingPeriod = "week" | "month";

export interface SpotlightPlan {
  id: string;
  name: string;
  billingPeriod: SpotlightBillingPeriod;
  price: number;
  currency: "INR";
  placementPriority: number;
  maxLocations?: number;
  features: string[];
}

export interface SpotlightSubscription {
  id: string;
  subjectType: SpotlightSubjectType;
  subjectId: string;
  planId: string;
  status: SpotlightStatus;
  startsAt: string;
  endsAt: string;
  targetLocations?: string[];
  targetCategoryIds?: string[];
  moderationStatus?: "approved" | "pending" | "rejected";
  impressions: number;
  clicks: number;
  profileViews: number;
  bookings: number;
  createdAt: string;
  updatedAt: string;
}

export interface SpotlightContext {
  location?: { city: string; state: string } | string;
  categoryIds?: string[];
  now?: string;
}

export interface SpotlightAnalyticsEvent {
  subscriptionId: string;
  type: "impression" | "click" | "profile-view" | "booking" | "enquiry";
  occurredAt: string;
}
