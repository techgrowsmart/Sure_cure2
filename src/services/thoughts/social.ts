import { getSession } from "@/lib/prototype-auth";
import type { ThoughtAuthor, ThoughtComment, ThoughtPost, ThoughtPulse } from "@/types/thoughts";

export interface FeedResponse {
  posts: ThoughtPost[];
  authors: ThoughtAuthor[];
  total: number;
  savedIds: string[];
  followingIds: string[];
  hasMore: boolean;
}

function getUserId(): string | undefined {
  const session = getSession();
  return session?.email ?? session?.name ?? undefined;
}

export async function getThoughtFeed(params?: { view?: "for-you" | "following" | "saved"; topic?: string; q?: string; offset?: number; limit?: number }): Promise<FeedResponse> {
  const search = new URLSearchParams();
  if (params?.view) search.set("view", params.view);
  if (params?.topic && params.topic !== "all") search.set("topic", params.topic);
  if (params?.q) search.set("q", params.q);
  if (params?.offset !== undefined) search.set("offset", String(params.offset));
  if (params?.limit !== undefined) search.set("limit", String(params.limit));

  const response = await fetch(`/api/thoughts/feed?${search.toString()}`, { cache: "no-store" });
  if (!response.ok) throw new Error("Failed to load thought feed");
  return response.json() as Promise<FeedResponse>;
}

export async function setThoughtPulse(thoughtId: string, pulseType: ThoughtPulse) {
  const userId = getUserId();
  if (!userId) throw new Error("Not authenticated");
  const response = await fetch("/api/thoughts/interactions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "pulse", thoughtId, pulseType }),
  });
  if (!response.ok) throw new Error("Failed to set Pulse");
  return response.json() as Promise<{ selected: ThoughtPulse; counts: Record<ThoughtPulse, number> }>;
}

export async function removeThoughtPulse(thoughtId: string) {
  const userId = getUserId();
  if (!userId) throw new Error("Not authenticated");
  const response = await fetch("/api/thoughts/interactions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "remove-pulse", thoughtId }),
  });
  if (!response.ok) throw new Error("Failed to remove Pulse");
  return response.json();
}

export async function saveThought(thoughtId: string) {
  const userId = getUserId();
  if (!userId) throw new Error("Not authenticated");
  const response = await fetch("/api/thoughts/interactions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "save", thoughtId }),
  });
  if (!response.ok) throw new Error("Failed to keep Thought");
}

export async function unsaveThought(thoughtId: string) {
  const userId = getUserId();
  if (!userId) throw new Error("Not authenticated");
  const response = await fetch("/api/thoughts/interactions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "unsave", thoughtId }),
  });
  if (!response.ok) throw new Error("Failed to unkeep Thought");
}

export async function followThoughtAuthor(authorId: string) {
  const userId = getUserId();
  if (!userId) throw new Error("Not authenticated");
  const response = await fetch("/api/thoughts/interactions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "follow", authorId }),
  });
  if (!response.ok) throw new Error("Failed to follow author");
}

export async function unfollowThoughtAuthor(authorId: string) {
  const userId = getUserId();
  if (!userId) throw new Error("Not authenticated");
  const response = await fetch("/api/thoughts/interactions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "unfollow", authorId }),
  });
  if (!response.ok) throw new Error("Failed to unfollow author");
}

export async function getThoughtComments(thoughtId: string): Promise<ThoughtComment[]> {
  const search = new URLSearchParams({ thoughtId });
  const response = await fetch(`/api/thoughts/comments?${search.toString()}`, { cache: "no-store" });
  if (!response.ok) throw new Error("Failed to load discussions");
  const payload = (await response.json()) as { comments: ThoughtComment[] };
  return payload.comments;
}

export async function createThoughtComment(thoughtId: string, body: string) {
  const userId = getUserId();
  if (!userId) throw new Error("Not authenticated");
  const response = await fetch("/api/thoughts/comments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ thoughtId, body }),
  });
  if (!response.ok) throw new Error("Failed to add discussion");
  return response.json() as Promise<{ comment: ThoughtComment }>;
}

export async function deleteOwnThoughtComment(commentId: string) {
  const userId = getUserId();
  if (!userId) throw new Error("Not authenticated");
  const response = await fetch(`/api/thoughts/comments?commentId=${encodeURIComponent(commentId)}`, { method: "DELETE" });
  if (!response.ok) throw new Error("Failed to delete discussion");
}

export async function trackAdEvent(type: "impression" | "click", adId: string, placement: string) {
  const userId = getUserId();
  await fetch("/api/thoughts/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, type, kind: "ad", id: adId, placement }),
  });
}

export async function trackSpotlightEvent(type: "impression" | "click", subscriptionId: string, placement: string) {
  const userId = getUserId();
  await fetch("/api/thoughts/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, type, kind: "spotlight", id: subscriptionId, placement }),
  });
}

export function getThoughtPulseSummary(post: ThoughtPost) {
  const total = Object.values(post.pulseCounts).reduce((sum, count) => sum + count, 0);
  return { counts: post.pulseCounts, total };
}
