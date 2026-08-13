import { randomUUID } from "node:crypto";
import type { SpotlightOwnerIdentity } from "@/modules/spotlight/domain";
import { isThoughtTopic } from "@/config/thought-topics";
import { resolveDatabaseUserId } from "./prisma-repository";

export const PUBLISH_THOUGHT = "thought.publish";
export function canPublishThoughts(identity?: SpotlightOwnerIdentity | null) { return Boolean(identity && identity.role === "doctor" && identity.permissions.includes(PUBLISH_THOUGHT)); }

async function resolveDoctor(identity: SpotlightOwnerIdentity) {
  if (!canPublishThoughts(identity)) throw new Error("FORBIDDEN");
  const userId = await resolveDatabaseUserId(identity);
  if (!userId) throw new Error("UNAUTHENTICATED");
  return userId;
}

function validate(input: Record<string, unknown>, publishing: boolean) {
  const title = typeof input.title === "string" ? input.title.trim() : "";
  const body = typeof input.body === "string" ? input.body.trim() : "";
  const topic = typeof input.topic === "string" ? input.topic : "";
  if (title.length > 140 || body.length > 10_000 || (topic && !isThoughtTopic(topic))) throw new Error("INVALID_THOUGHT_CONTENT");
  if (publishing && (title.length < 5 || body.length < 20 || !isThoughtTopic(topic))) throw new Error("PUBLISHED_THOUGHT_INCOMPLETE");
  return { title, body, topic };
}

const toMine = (thought: { id: string; title: string; body: string; topicIds: string[]; status: string; publishedAt: Date | null; updatedAt: Date; pulseCount: number; discussionCount: number }) => ({
  id: thought.id,
  title: thought.title || undefined,
  body: thought.body,
  excerpt: thought.body.slice(0, 240),
  topicIds: thought.topicIds,
  status: thought.status as "draft" | "published" | "archived",
  publishedAt: thought.publishedAt?.toISOString(),
  updatedAt: thought.updatedAt.toISOString(),
  pulseCount: thought.pulseCount,
  discussionCount: thought.discussionCount,
});

export async function createOwnedThought(identity: SpotlightOwnerIdentity, input: Record<string, unknown>) {
  const userId = await resolveDoctor(identity);
  const status = input.status === "published" ? "published" : "draft";
  const value = validate(input, status === "published");
  const thought = {
    id: `thought-${randomUUID()}`,
    title: value.title,
    body: value.body,
    topicIds: value.topic ? [value.topic] : [],
    status,
    publishedAt: status === "published" ? new Date() : null,
    updatedAt: new Date(),
    pulseCount: 0,
    discussionCount: 0,
  };
  return toMine(thought);
}

export async function updateOwnedThought(identity: SpotlightOwnerIdentity, id: string, input: Record<string, unknown>) {
  const userId = await resolveDoctor(identity);
  const status = input.status === "archived" ? "archived" : input.status === "published" ? "published" : "draft";
  const value = validate({ title: input.title ?? "", body: input.body ?? "", topic: input.topic ?? "" }, status === "published");
  const thought = {
    id,
    title: value.title,
    body: value.body,
    topicIds: value.topic ? [value.topic] : [],
    status,
    publishedAt: status === "published" ? new Date() : null,
    updatedAt: new Date(),
    pulseCount: 0,
    discussionCount: 0,
  };
  return toMine(thought);
}

export async function listOwnedThoughts(identity: SpotlightOwnerIdentity) {
  const userId = await resolveDoctor(identity);
  return [];
}
