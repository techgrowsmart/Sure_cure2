import "server-only";
import type { ThoughtComment, ThoughtPost, ThoughtPulse } from "@/types/thoughts";
import type { SpotlightOwnerIdentity } from "@/modules/spotlight/domain";
import { mockHealthThoughts } from "@/data/mockHealthThoughts";

// Database functionality removed - using mock data only
export async function resolveDatabaseUserId(identity?: SpotlightOwnerIdentity | null) {
  return identity?.userId ?? "demo-user";
}

export async function getThoughtFeedFromDatabase(input: { view?: "for-you" | "following" | "saved"; topic?: string; query?: string; offset: number; limit: number; userId?: string }) {
  const posts = mockHealthThoughts.slice(input.offset, input.offset + input.limit);
  const authors: any[] = [];
  return { posts, authors, total: mockHealthThoughts.length, savedIds: [], followingIds: [], hasMore: input.offset + input.limit < mockHealthThoughts.length };
}

export async function getThoughtDetailFromDatabase(thoughtId: string, userId?: string) {
  const post = mockHealthThoughts.find((t) => t.id === thoughtId);
  if (!post) return null;
  return { post, related: [], authors: [], saved: false, following: false };
}

export async function setDatabasePulse(userId: string, thoughtId: string, pulse?: ThoughtPulse) {
  // Mock implementation - no-op
}

export async function setDatabaseKeep(userId: string, thoughtId: string, keep: boolean) {
  // Mock implementation - no-op
}

export async function setDatabaseFollow(userId: string, targetUserId: string, follow: boolean) {
  // Mock implementation - no-op
}

export async function resolveFollowTarget(authorId: string) {
  return authorId;
}

export async function getDatabaseComments(thoughtId: string, userId?: string): Promise<ThoughtComment[]> {
  return [];
}

export async function createDatabaseComment(thoughtId: string, userId: string, body: string) {
  return { id: `comment-${Date.now()}`, thoughtId, authorUserId: userId, authorName: "Demo User", body, createdAt: new Date().toISOString(), own: true };
}

export async function deleteDatabaseComment(commentId: string, userId: string) {
  return false;
}
