"use client";

import { useCallback } from "react";
import { trackSpotlightEvent } from "./storage";
import { SpotlightAnalyticsEvent } from "@/types/spotlight";

export function useSpotlightAnalytics(subscriptionId: string) {
  const record = useCallback(
    (type: SpotlightAnalyticsEvent["type"]) => {
      trackSpotlightEvent({
        subscriptionId,
        type,
        occurredAt: new Date().toISOString(),
      });
    },
    [subscriptionId],
  );

  const onClick = useCallback(() => record("click"), [record]);
  const onViewProfile = useCallback(() => record("profile-view"), [record]);
  const onBook = useCallback(() => record("booking"), [record]);
  const onEnquiry = useCallback(() => record("enquiry"), [record]);

  return { onClick, onViewProfile, onBook, onEnquiry, record };
}
