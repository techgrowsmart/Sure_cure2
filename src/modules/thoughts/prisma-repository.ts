import "server-only";
import { prisma } from "@/lib/db/prisma";
import { PulseType, ThoughtStatus, UserRole } from "@/generated/prisma/enums";
import type { Prisma } from "@/generated/prisma/client";
import type { ThoughtAuthor, ThoughtAuthorType, ThoughtComment, ThoughtPost, ThoughtPulse } from "@/types/thoughts";
import type { SpotlightOwnerIdentity } from "@/modules/spotlight/domain";

const pulseToDb: Record<ThoughtPulse, PulseType> = { heartbeat: PulseType.HEARTBEAT, clear: PulseType.CLEAR, backing: PulseType.BACKING, uplift: PulseType.UPLIFT, grateful: PulseType.GRATEFUL };
const pulseFromDb: Record<PulseType, ThoughtPulse> = { HEARTBEAT: "heartbeat", CLEAR: "clear", BACKING: "backing", UPLIFT: "uplift", GRATEFUL: "grateful" };

export async function resolveDatabaseUserId(identity?: SpotlightOwnerIdentity | null) {
  if (!identity) return undefined;
  const exact = await prisma.user.findFirst({ where: { OR: [{ id: identity.userId }, ...(identity.email ? [{ email: identity.email }] : [])] }, select: { id: true } });
  if (exact) return exact.id;
  const roleMap: Record<string, UserRole> = { patient: UserRole.PATIENT, doctor: UserRole.DOCTOR, vendor: UserRole.VENDOR_ADMIN, ambulance: UserRole.AMBULANCE_USER, "medical-representative": UserRole.MEDICAL_REPRESENTATIVE };
  const role = roleMap[identity.role];
  return role ? (await prisma.user.findFirst({ where: { role, dataOrigin: "SEED" }, orderBy: { id: "asc" }, select: { id: true } }))?.id : undefined;
}

function authorType(profileType?: string, organizationType?: string): ThoughtAuthorType {
  const value = organizationType ?? profileType ?? "VERIFIED_HEALTH_INSTITUTION";
  const map: Record<string, ThoughtAuthorType> = { DOCTOR: "doctor", VETERINARIAN: "veterinarian", MEDICAL_REPRESENTATIVE: "medical-representative", HOSPITAL: "hospital", CLINIC: "clinic", LAB: "lab", DIAGNOSTIC_CENTRE: "diagnostic-centre", BLOOD_BANK: "blood-bank", PHARMACY: "pharmacy", AMBULANCE_PROVIDER: "ambulance-provider" };
  return map[value] ?? "verified-health-institution";
}

type ThoughtRow = Awaited<ReturnType<typeof queryThoughtRows>>[number];
function queryThoughtRows(where: Prisma.ThoughtWhereInput, skip: number, take: number) {
  return prisma.thought.findMany({
    where, skip, take, orderBy: [{ publishedAt: "desc" }, { id: "asc" }],
    include: {
      author: { include: { professional: true } },
      authorOrganization: true,
      media: { orderBy: { position: "asc" } },
      pulses: { select: { type: true, userId: true } },
      _count: { select: { comments: true } },
    },
  });
}

function toAuthor(row: ThoughtRow): ThoughtAuthor {
  const organization = row.authorOrganization;
  const profile = row.author.professional;
  return organization ? { id: organization.id, type: authorType(undefined, organization.type), name: organization.name, credential: organization.type.replaceAll("_", " ").toLowerCase(), image: organization.logoUrl, verified: organization.verified, profileHref: `/providers/${organization.slug}` }
    : { id: row.author.id, type: authorType(profile?.entityType), name: row.author.displayName, credential: profile?.title ?? row.author.role.replaceAll("_", " ").toLowerCase(), image: row.author.avatarUrl ?? "/demo/health-thoughts/editorial-fallback.png", verified: profile?.verified ?? false, profileHref: profile ? `/providers/${profile.slug}` : "/health-thoughts" };
}

function toPost(row: ThoughtRow, userId?: string): ThoughtPost {
  const counts: Record<ThoughtPulse, number> = { heartbeat: 0, clear: 0, backing: 0, uplift: 0, grateful: 0 };
  row.pulses.forEach((pulse) => { counts[pulseFromDb[pulse.type]] += 1; });
  const selected = row.pulses.find((pulse) => pulse.userId === userId);
  const author = toAuthor(row);
  return { id: row.id, authorId: author.id, authorType: author.type, author, title: row.title, body: row.body, excerpt: row.body.slice(0, 220), media: row.media.map((item) => ({ type: "image" as const, url: item.url, alt: item.alt })), topicIds: row.topicIds, pulseCounts: counts, selectedPulse: selected ? pulseFromDb[selected.type] : undefined, commentCount: row._count.comments, publishedAt: (row.publishedAt ?? row.updatedAt).toISOString(), updatedAt: row.updatedAt.toISOString() };
}

export async function getThoughtFeedFromDatabase(input: { view?: "for-you" | "following" | "saved"; topic?: string; query?: string; offset: number; limit: number; userId?: string }) {
  const where: Prisma.ThoughtWhereInput = { status: ThoughtStatus.PUBLISHED };
  if (input.topic && input.topic !== "all") where.topicIds = { has: input.topic };
  if (input.query) where.OR = [{ title: { contains: input.query, mode: "insensitive" } }, { body: { contains: input.query, mode: "insensitive" } }, { topicIds: { has: input.query } }, { author: { displayName: { contains: input.query, mode: "insensitive" } } }, { authorOrganization: { name: { contains: input.query, mode: "insensitive" } } }];
  if (input.view === "saved") where.keptBy = { some: { userId: input.userId ?? "__anonymous__" } };
  if (input.view === "following") where.OR = [{ authorUserId: { in: await prisma.follow.findMany({ where: { followerUserId: input.userId ?? "__anonymous__" }, select: { targetUserId: true } }).then((rows) => rows.map((row) => row.targetUserId)) } }];
  const [rows, total, savedRows, followingRows] = await Promise.all([
    queryThoughtRows(where, input.offset, input.limit), prisma.thought.count({ where }),
    input.userId ? prisma.keptThought.findMany({ where: { userId: input.userId }, select: { thoughtId: true } }) : [],
    input.userId ? prisma.follow.findMany({ where: { followerUserId: input.userId }, select: { targetUserId: true } }) : [],
  ]);
  const posts = rows.map((row) => toPost(row, input.userId));
  const authors = Array.from(new Map(posts.flatMap((post) => post.author ? [[post.author.id, post.author] as const] : [])).values());
  return { posts, authors, total, savedIds: savedRows.map((row) => row.thoughtId), followingIds: followingRows.map((row) => row.targetUserId), hasMore: total > input.offset + rows.length };
}

export async function getThoughtDetailFromDatabase(thoughtId: string, userId?: string) {
  const rows = await queryThoughtRows({ id: thoughtId, status: ThoughtStatus.PUBLISHED }, 0, 1);
  const row = rows[0];
  if (!row) return null;
  const post = toPost(row, userId);
  const relatedRows = await queryThoughtRows({ id: { not: thoughtId }, status: ThoughtStatus.PUBLISHED, topicIds: { hasSome: row.topicIds } }, 0, 3);
  const related = relatedRows.map((item) => toPost(item, userId));
  const saved = userId ? Boolean(await prisma.keptThought.findUnique({ where: { thoughtId_userId: { thoughtId, userId } } })) : false;
  const followTarget = await resolveFollowTarget(post.authorId);
  const following = userId && followTarget ? Boolean(await prisma.follow.findUnique({ where: { followerUserId_targetUserId: { followerUserId: userId, targetUserId: followTarget } } })) : false;
  const authors = Array.from(new Map([post, ...related].flatMap((item) => item.author ? [[item.author.id, item.author] as const] : [])).values());
  return { post, related, authors, saved, following };
}

export async function setDatabasePulse(userId: string, thoughtId: string, pulse?: ThoughtPulse) {
  if (!pulse) await prisma.thoughtPulse.deleteMany({ where: { userId, thoughtId } });
  else await prisma.thoughtPulse.upsert({ where: { thoughtId_userId: { thoughtId, userId } }, create: { id: `pulse-${thoughtId}-${userId}`, thoughtId, userId, type: pulseToDb[pulse] }, update: { type: pulseToDb[pulse] } });
}
export async function setDatabaseKeep(userId: string, thoughtId: string, keep: boolean) { if (keep) await prisma.keptThought.upsert({ where: { thoughtId_userId: { thoughtId, userId } }, create: { id: `kept-${thoughtId}-${userId}`, thoughtId, userId }, update: {} }); else await prisma.keptThought.deleteMany({ where: { thoughtId, userId } }); }
export async function setDatabaseFollow(userId: string, targetUserId: string, follow: boolean) { if (follow) await prisma.follow.upsert({ where: { followerUserId_targetUserId: { followerUserId: userId, targetUserId } }, create: { id: `follow-${userId}-${targetUserId}`, followerUserId: userId, targetUserId }, update: {} }); else await prisma.follow.deleteMany({ where: { followerUserId: userId, targetUserId } }); }
export async function resolveFollowTarget(authorId: string) { return (await prisma.user.findUnique({ where: { id: authorId }, select: { id: true } }))?.id ?? (await prisma.organization.findUnique({ where: { id: authorId }, include: { memberships: { where: { role: "OWNER" }, take: 1 } } }))?.memberships[0]?.userId; }
export async function getDatabaseComments(thoughtId: string, userId?: string): Promise<ThoughtComment[]> { const rows = await prisma.thoughtComment.findMany({ where: { thoughtId }, orderBy: { createdAt: "asc" }, include: { author: true } }); return rows.map((row) => ({ id: row.id, thoughtId, authorUserId: row.authorUserId, authorName: row.author.displayName, body: row.body, createdAt: row.createdAt.toISOString(), own: row.authorUserId === userId })); }
export async function createDatabaseComment(thoughtId: string, userId: string, body: string) { const row = await prisma.thoughtComment.create({ data: { id: `comment-${thoughtId}-${userId}-${Date.now()}`, thoughtId, authorUserId: userId, body }, include: { author: true } }); return { id: row.id, thoughtId, authorUserId: userId, authorName: row.author.displayName, body: row.body, createdAt: row.createdAt.toISOString(), own: true }; }
export async function deleteDatabaseComment(commentId: string, userId: string) { return (await prisma.thoughtComment.deleteMany({ where: { id: commentId, authorUserId: userId } })).count > 0; }
