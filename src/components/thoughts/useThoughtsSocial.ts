"use client";

import { useEffect, useState } from "react";
import { getThoughtFeed } from "@/services/thoughts/social";
import type { FeedResponse } from "@/services/thoughts/social";

const empty: FeedResponse = { posts: [], authors: [], total: 0, savedIds: [], followingIds: [], hasMore: false };

export function useThoughtsSocial() {
  const [state, setState] = useState<FeedResponse>(empty);
  useEffect(() => {
    getThoughtFeed({ limit: 7 }).then(setState).catch(() => setState(empty));
  }, []);
  return state;
}
