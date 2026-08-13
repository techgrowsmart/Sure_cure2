import { healthThoughts } from "@/data/demo/healthThoughts";
import { getPublicProviderProfileRouteById } from "@/lib/routes/providers";
import type { ThoughtComment, ThoughtPulse, ThoughtAuthor } from "@/types/thoughts";

export interface ThoughtRecord {
  id: string;
  authorId: string;
  authorType: ThoughtAuthor["type"];
  createdByUserId: string;
  title?: string;
  body: string;
  excerpt: string;
  media?: Array<{ type: "image"; url: string; alt: string }>;
  topicIds: string[];
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
  status: "draft" | "published" | "archived" | "scheduled" | "hidden" | "removed";
  visibility: "public" | "followers";
}

export interface ThoughtAuthorRecord {
  id: string;
  type: ThoughtAuthor["type"];
  name: string;
  credential: string;
  image: string;
  verified: boolean;
  profileHref: string;
}

export interface PulseRecord {
  id: string;
  thoughtId: string;
  userId: string;
  type: ThoughtPulse;
  createdAt: string;
  updatedAt: string;
}

export interface CommentRecord {
  id: string;
  thoughtId: string;
  authorUserId: string;
  authorName: string;
  parentCommentId?: string;
  body: string;
  status: "active" | "hidden" | "removed";
  createdAt: string;
  updatedAt: string;
}

export interface SavedThoughtRecord {
  userId: string;
  thoughtId: string;
  createdAt: string;
}

export interface FollowRecord {
  followerUserId: string;
  targetId: string;
  targetType: string;
  createdAt: string;
}

export interface AdEventRecord {
  id: string;
  type: "impression" | "click";
  adId: string;
  placement: string;
  userId?: string;
  occurredAt: string;
}

export interface SpotlightEventRecord {
  id: string;
  type: "impression" | "click";
  subscriptionId: string;
  placement: string;
  userId?: string;
  occurredAt: string;
}

const THOUGHTS = new Map<string, ThoughtRecord>();
const AUTHORS = new Map<string, ThoughtAuthorRecord>();
const PULSES = new Map<string, PulseRecord>();
const COMMENTS = new Map<string, CommentRecord>();
const SAVED = new Map<string, SavedThoughtRecord>();
const FOLLOWS = new Map<string, FollowRecord>();
const AD_EVENTS: AdEventRecord[] = [];
const SPOTLIGHT_EVENTS: SpotlightEventRecord[] = [];
const STORE_PATH = process.env.SURECURE_THOUGHTS_STORE_PATH || join(process.cwd(), "data/runtime/thoughts.json");
let loaded = false;

interface PersistedThoughtState { thoughts: ThoughtRecord[]; authors: ThoughtAuthorRecord[]; pulses: PulseRecord[]; comments: CommentRecord[]; saved: SavedThoughtRecord[]; follows: FollowRecord[]; }
function snapshot(): PersistedThoughtState { return { thoughts: [...THOUGHTS.values()], authors: [...AUTHORS.values()], pulses: [...PULSES.values()], comments: [...COMMENTS.values()], saved: [...SAVED.values()], follows: [...FOLLOWS.values()] }; }
function persist() { mkdirSync(dirname(STORE_PATH), { recursive: true }); const temporary = `${STORE_PATH}.${process.pid}.tmp`; writeFileSync(temporary, JSON.stringify(snapshot(), null, 2), { encoding: "utf8", mode: 0o600 }); renameSync(temporary, STORE_PATH); }
function restore() { if (loaded) return; loaded = true; if (!existsSync(/* turbopackIgnore: true */ STORE_PATH)) return; try { const saved = JSON.parse(readFileSync(/* turbopackIgnore: true */ STORE_PATH, "utf8")) as PersistedThoughtState; saved.thoughts?.forEach(item => THOUGHTS.set(item.id, item)); saved.authors?.forEach(item => AUTHORS.set(item.id, item)); saved.pulses?.forEach(item => PULSES.set(`${item.userId}:${item.thoughtId}`, item)); saved.comments?.forEach(item => COMMENTS.set(item.id, item)); saved.saved?.forEach(item => SAVED.set(`${item.userId}:${item.thoughtId}`, item)); saved.follows?.forEach(item => FOLLOWS.set(`${item.followerUserId}:${item.targetId}`, item)); } catch { throw new Error("THOUGHT_STORE_CORRUPT"); } }

function authorTypeFromString(input: string): ThoughtAuthor["type"] {
  switch (input) {
    case "veterinarian":
      return "veterinarian";
    case "hospital":
      return "hospital";
    case "lab":
      return "lab";
    case "diagnostic-centre":
      return "diagnostic-centre";
    case "blood-bank":
      return "blood-bank";
    case "pharmacy":
      return "pharmacy";
    case "verified-health-institution":
      return "verified-health-institution";
    default:
      return "doctor";
  }
}

function seed() {
  restore();
  if (THOUGHTS.size > 0) return;

  const seenAuthors = new Set<string>();
  healthThoughts.forEach((thought, index) => {
    const authorType = authorTypeFromString(thought.authorType.toLowerCase().replace(/\s+/g, "-"));
    const profileHref = getPublicProviderProfileRouteById(thought.authorId);

    if (!seenAuthors.has(thought.authorId)) {
      seenAuthors.add(thought.authorId);
      AUTHORS.set(thought.authorId, {
        id: thought.authorId,
        type: authorType,
        name: thought.author,
        credential: `${thought.authorType} · ${thought.facility}`,
        image: thought.authorImage,
        verified: thought.verified,
        profileHref,
      });
    }

    THOUGHTS.set(thought.id, {
      id: thought.id,
      authorId: thought.authorId,
      authorType,
      createdByUserId: `seed:${thought.authorId}`,
      title: thought.title,
      body: thought.body,
      excerpt: thought.excerpt,
      media:
        thought.image && thought.image !== "/demo/health-thoughts/editorial-fallback.png"
          ? [{ type: "image", url: thought.image, alt: thought.title ?? "Thought image" }]
          : undefined,
      topicIds: [thought.category, ...(index === 0 ? ["mobility"] : [])],
      publishedAt: new Date(Date.now() - index * 10_800_000).toISOString(),
      createdAt: new Date(Date.now() - index * 10_800_000).toISOString(),
      updatedAt: new Date(Date.now() - index * 10_800_000).toISOString(),
      status: "published",
      visibility: "public",
    });
  });
  persist();
}

export function listThoughts(): ThoughtRecord[] {
  seed();
  return Array.from(THOUGHTS.values()).filter(item => item.status === "published").sort((a, b) => +new Date(b.publishedAt ?? 0) - +new Date(a.publishedAt ?? 0));
}

export function getPublishedThoughtsByAuthor(authorId: string): ThoughtRecord[] {
  seed();
  return Array.from(THOUGHTS.values())
    .filter((item) => item.authorId === authorId && item.status === "published" && item.visibility === "public")
    .sort((a, b) => +new Date(b.publishedAt ?? 0) - +new Date(a.publishedAt ?? 0));
}

export function listThoughtsByOwner(userId: string): ThoughtRecord[] { seed(); return [...THOUGHTS.values()].filter(item => item.createdByUserId === userId && !["removed", "hidden", "archived"].includes(item.status)).sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt)); }
export function upsertAuthor(author: ThoughtAuthorRecord) { seed(); AUTHORS.set(author.id, author); persist(); }
export function createThoughtRecord(input: Omit<ThoughtRecord, "id" | "createdAt" | "updatedAt" | "publishedAt">): ThoughtRecord { seed(); const now = new Date().toISOString(); const record: ThoughtRecord = { ...input, id: `thought-${randomUUID()}`, createdAt: now, updatedAt: now, publishedAt: input.status === "published" ? now : undefined }; THOUGHTS.set(record.id, record); persist(); return record; }
export function updateThoughtRecord(id: string, ownerUserId: string, changes: Partial<Pick<ThoughtRecord, "title" | "body" | "excerpt" | "topicIds" | "media" | "status" | "visibility">>): ThoughtRecord | undefined { seed(); const current = THOUGHTS.get(id); if (!current || current.createdByUserId !== ownerUserId) return; const now = new Date().toISOString(); const nextStatus = changes.status ?? current.status; const updated = { ...current, ...changes, status: nextStatus, publishedAt: nextStatus === "published" ? current.publishedAt ?? now : current.publishedAt, updatedAt: now }; THOUGHTS.set(id, updated); persist(); return updated; }

export function getThoughtById(id: string): ThoughtRecord | undefined {
  seed();
  return THOUGHTS.get(id);
}

export function listAuthors(): ThoughtAuthorRecord[] {
  seed();
  return Array.from(AUTHORS.values());
}

export function getAuthorById(id: string): ThoughtAuthorRecord | undefined {
  seed();
  return AUTHORS.get(id);
}

export function getPulseForUser(userId: string, thoughtId: string): ThoughtPulse | undefined {
  seed();
  for (const pulse of PULSES.values()) {
    if (pulse.userId === userId && pulse.thoughtId === thoughtId) return pulse.type;
  }
}

export function setPulse(userId: string, thoughtId: string, type: ThoughtPulse): void {
  seed();
  removePulse(userId, thoughtId);
  PULSES.set(`${userId}:${thoughtId}`, { id: `${Date.now()}`, userId, thoughtId, type, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
  persist();
}

export function removePulse(userId: string, thoughtId: string): void {
  seed();
  PULSES.delete(`${userId}:${thoughtId}`);
  persist();
}

export function getPulseCounts(thoughtId: string): Record<ThoughtPulse, number> {
  seed();
  const counts: Record<ThoughtPulse, number> = { heartbeat: 0, clear: 0, backing: 0, uplift: 0, grateful: 0 };
  for (const pulse of PULSES.values()) {
    if (pulse.thoughtId === thoughtId) counts[pulse.type] += 1;
  }
  return counts;
}

function toCommentView(record: CommentRecord, currentUserId?: string): ThoughtComment {
  return {
    id: record.id,
    thoughtId: record.thoughtId,
    authorUserId: record.authorUserId,
    authorName: record.authorName,
    body: record.body,
    createdAt: record.createdAt,
    own: !!currentUserId && record.authorUserId === currentUserId,
  };
}

export function listComments(thoughtId: string, currentUserId?: string): ThoughtComment[] {
  seed();
  return Array.from(COMMENTS.values())
    .filter((c) => c.thoughtId === thoughtId && c.status === "active")
    .sort((a, b) => +new Date(a.createdAt) - +new Date(b.createdAt))
    .map((c) => toCommentView(c, currentUserId));
}

export function commentCount(thoughtId: string): number {
  seed();
  return Array.from(COMMENTS.values()).filter((c) => c.thoughtId === thoughtId && c.status === "active").length;
}

export function addComment(thoughtId: string, authorUserId: string, authorName: string, body: string, parentCommentId?: string): CommentRecord {
  seed();
  const comment: CommentRecord = {
    id: `comment-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    thoughtId,
    authorUserId,
    authorName,
    parentCommentId,
    body: body.trim(),
    status: "active",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  COMMENTS.set(comment.id, comment);
  persist();
  return comment;
}

export function deleteComment(commentId: string, authorUserId: string): boolean {
  seed();
  const comment = COMMENTS.get(commentId);
  if (!comment || comment.authorUserId !== authorUserId || comment.status !== "active") return false;
  comment.status = "removed";
  comment.updatedAt = new Date().toISOString();
  persist();
  return true;
}

export function isSaved(userId: string, thoughtId: string): boolean {
  seed();
  return SAVED.has(`${userId}:${thoughtId}`);
}

export function saveThought(userId: string, thoughtId: string): void {
  seed();
  if (!isSaved(userId, thoughtId)) {
    SAVED.set(`${userId}:${thoughtId}`, { userId, thoughtId, createdAt: new Date().toISOString() });
    persist();
  }
}

export function unsaveThought(userId: string, thoughtId: string): void {
  seed();
  SAVED.delete(`${userId}:${thoughtId}`);
  persist();
}

export function listSavedThoughtIds(userId: string): string[] {
  seed();
  return Array.from(SAVED.values())
    .filter((s) => s.userId === userId)
    .map((s) => s.thoughtId)
    .sort((a, b) => +new Date(THOUGHTS.get(b)?.publishedAt ?? 0) - +new Date(THOUGHTS.get(a)?.publishedAt ?? 0));
}

export function isFollowing(followerUserId: string, targetId: string): boolean {
  seed();
  return FOLLOWS.has(`${followerUserId}:${targetId}`);
}

export function follow(followerUserId: string, targetId: string, targetType: string): void {
  seed();
  if (!isFollowing(followerUserId, targetId)) {
    FOLLOWS.set(`${followerUserId}:${targetId}`, { followerUserId, targetId, targetType, createdAt: new Date().toISOString() });
    persist();
  }
}

export function unfollow(followerUserId: string, targetId: string): void {
  seed();
  FOLLOWS.delete(`${followerUserId}:${targetId}`);
  persist();
}

export function listFollowingIds(followerUserId: string): string[] {
  seed();
  return Array.from(FOLLOWS.values())
    .filter((f) => f.followerUserId === followerUserId)
    .map((f) => f.targetId);
}

export function recordAdEvent(type: "impression" | "click", adId: string, placement: string, userId?: string): void {
  AD_EVENTS.push({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, type, adId, placement, userId, occurredAt: new Date().toISOString() });
  if (AD_EVENTS.length > 500) AD_EVENTS.shift();
}

export function recordSpotlightEvent(type: "impression" | "click", subscriptionId: string, placement: string, userId?: string): void {
  SPOTLIGHT_EVENTS.push({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, type, subscriptionId, placement, userId, occurredAt: new Date().toISOString() });
  if (SPOTLIGHT_EVENTS.length > 500) SPOTLIGHT_EVENTS.shift();
}
import "server-only";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { randomUUID } from "node:crypto";
