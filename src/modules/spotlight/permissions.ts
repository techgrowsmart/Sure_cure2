import type { SpotlightOwnerIdentity } from "./domain";
export const MANAGE_SPOTLIGHT = "spotlight.campaign.manage";
export function canManageSpotlight(identity?: SpotlightOwnerIdentity | null) { return Boolean(identity && identity.role !== "patient" && identity.permissions.includes(MANAGE_SPOTLIGHT) && identity.entityIds.length); }
export function assertCanManageSpotlight(identity: SpotlightOwnerIdentity) { if (!canManageSpotlight(identity)) throw new Error("FORBIDDEN"); }
export function assertCampaignOwnership(identity: SpotlightOwnerIdentity, promoterEntityId: string) { if (!canManageSpotlight(identity) || !identity.entityIds.includes(promoterEntityId)) throw new Error("FORBIDDEN"); }
