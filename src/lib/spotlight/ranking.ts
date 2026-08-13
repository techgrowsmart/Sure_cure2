import { SpotlightSubscription, SpotlightContext, SpotlightPlan } from "@/types/spotlight";
import { spotlightPlans } from "@/data/demo/spotlightPlans";

function getPlan(planId: string): SpotlightPlan | undefined {
  return spotlightPlans.find((p) => p.id === planId);
}

function locationRelevance(subscription: SpotlightSubscription, context?: SpotlightContext): number {
  if (!context?.location) return 0.5;
  const patientLocation = typeof context.location === "string" ? context.location : `${context.location.city}, ${context.location.state}`;
  const targets = subscription.targetLocations ?? [];
  if (targets.some((t) => patientLocation.toLowerCase().includes(t.toLowerCase()) || t.toLowerCase().includes(patientLocation.toLowerCase()))) return 1;
  if (targets.length === 0) return 0.4;
  return 0.2;
}

function categoryRelevance(subscription: SpotlightSubscription, context?: SpotlightContext): number {
  if (!context?.categoryIds || context.categoryIds.length === 0) return 0.5;
  const targets = subscription.targetCategoryIds ?? [];
  const match = context.categoryIds.some((c) => targets.some((t) => c === t || c.includes(t) || t.includes(c)));
  return match ? 1 : 0.25;
}

function freshness(subscription: SpotlightSubscription, now: string): number {
  const created = new Date(subscription.createdAt).getTime();
  const current = new Date(now).getTime();
  const days = (current - created) / (1000 * 60 * 60 * 24);
  return Math.max(0.2, 1 - days / 60);
}

function fairnessRotation(subscription: SpotlightSubscription, sessionSeed?: number): number {
  const idSum = subscription.id.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const seed = (sessionSeed ?? 0) + idSum;
  const daily = Math.sin(seed) * 0.5 + 0.5;
  return 0.5 + daily * 0.5;
}

export interface RankedSpotlight {
  subscription: SpotlightSubscription;
  score: number;
}

export function rankSpotlights(
  subscriptions: SpotlightSubscription[],
  context?: SpotlightContext,
  sessionSeed?: number,
  now = new Date().toISOString(),
): RankedSpotlight[] {
  return subscriptions
    .map((subscription) => {
      const plan = getPlan(subscription.planId);
      const planPriority = plan?.placementPriority ?? 1;
      const planWeight = planPriority * 3;

      const score =
        10 + // base eligibility
        planWeight +
        locationRelevance(subscription, context) * 12 +
        categoryRelevance(subscription, context) * 8 +
        freshness(subscription, now) * 4 +
        fairnessRotation(subscription, sessionSeed) * 4;

      return { subscription, score };
    })
    .sort((a, b) => b.score - a.score);
}
