import { SpotlightPlan } from "@/types/spotlight";

export const spotlightPlans: SpotlightPlan[] = [
  {
    id: "starter",
    name: "Spotlight Starter",
    billingPeriod: "month",
    price: 999,
    currency: "INR",
    placementPriority: 1,
    maxLocations: 1,
    features: ["Featured on Patient Home", "Target 1 location", "Basic analytics"],
  },
  {
    id: "plus",
    name: "Spotlight Plus",
    billingPeriod: "month",
    price: 1999,
    currency: "INR",
    placementPriority: 2,
    maxLocations: 2,
    features: ["Higher placement weight", "Target up to 2 locations", "Category targeting", "Priority badge"],
  },
  {
    id: "pro",
    name: "Spotlight Pro",
    billingPeriod: "month",
    price: 3499,
    currency: "INR",
    placementPriority: 3,
    maxLocations: 4,
    features: ["Top placement weight", "Target up to 4 locations", "Category & service targeting", "Full analytics"],
  },
];
