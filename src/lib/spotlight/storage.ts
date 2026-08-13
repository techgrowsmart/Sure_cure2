import { SpotlightSubscription, SpotlightAnalyticsEvent } from "@/types/spotlight";
import { seedSpotlightSubscriptions } from "@/data/demo/spotlightSubscriptions";

const SPOTLIGHT_SUBS_KEY = "surecure_spotlight_subscriptions";
const SPOTLIGHT_EVENTS_KEY = "surecure_spotlight_events";
const SPOTLIGHT_VERSION_KEY = "surecure_spotlight_version";
const SPOTLIGHT_CURRENT_VERSION = "1";

function readJSON<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const item = localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : null;
  } catch {
    return null;
  }
}

function writeJSON<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("Error writing to localStorage:", error);
  }
}

export function getSpotlightSubscriptions(): SpotlightSubscription[] {
  if (typeof window === "undefined") return seedSpotlightSubscriptions;
  const version = localStorage.getItem(SPOTLIGHT_VERSION_KEY);
  const stored = readJSON<SpotlightSubscription[]>(SPOTLIGHT_SUBS_KEY);
  if (version === SPOTLIGHT_CURRENT_VERSION && stored && stored.length > 0) return stored;
  writeJSON(SPOTLIGHT_SUBS_KEY, seedSpotlightSubscriptions);
  localStorage.setItem(SPOTLIGHT_VERSION_KEY, SPOTLIGHT_CURRENT_VERSION);
  return seedSpotlightSubscriptions;
}

export function createSpotlightSubscription(subscription: SpotlightSubscription): SpotlightSubscription[] {
  const all = getSpotlightSubscriptions();
  const next = [...all, subscription];
  writeJSON(SPOTLIGHT_SUBS_KEY, next);
  return next;
}

export function updateSpotlightSubscription(id: string, patch: Partial<SpotlightSubscription>): SpotlightSubscription[] {
  const all = getSpotlightSubscriptions();
  const next = all.map((sub) => (sub.id === id ? { ...sub, ...patch, updatedAt: new Date().toISOString() } : sub));
  writeJSON(SPOTLIGHT_SUBS_KEY, next);
  return next;
}

export function cancelSpotlightSubscription(id: string): SpotlightSubscription[] {
  return updateSpotlightSubscription(id, { status: "cancelled" });
}

export function pauseSpotlightSubscription(id: string): SpotlightSubscription[] {
  return updateSpotlightSubscription(id, { status: "paused" });
}

export function activateSpotlightSubscription(id: string): SpotlightSubscription[] {
  return updateSpotlightSubscription(id, { status: "active" });
}

export function trackSpotlightEvent(event: SpotlightAnalyticsEvent): void {
  if (typeof window === "undefined") return;
  const events = readJSON<SpotlightAnalyticsEvent[]>(SPOTLIGHT_EVENTS_KEY) ?? [];
  events.push(event);
  writeJSON(SPOTLIGHT_EVENTS_KEY, events);
}

export function getSpotlightAnalyticsSummary(subscriptionId: string) {
  if (typeof window === "undefined") {
    const sub = seedSpotlightSubscriptions.find((s) => s.id === subscriptionId);
    return { impressions: sub?.impressions ?? 0, clicks: sub?.clicks ?? 0, profileViews: sub?.profileViews ?? 0, bookings: sub?.bookings ?? 0 };
  }
  const stored = getSpotlightSubscriptions();
  const sub = stored.find((s) => s.id === subscriptionId);
  return {
    impressions: sub?.impressions ?? 0,
    clicks: sub?.clicks ?? 0,
    profileViews: sub?.profileViews ?? 0,
    bookings: sub?.bookings ?? 0,
  };
}
