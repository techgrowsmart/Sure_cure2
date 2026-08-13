# Thoughts publishing

Thoughts uses one server store for Doctor publishing, the global feed, workspace rail, Pulse, discussions, Keep and follow relations. Only the Doctor workspace exposes `MyThoughts`; every other role is engagement-only.

## Identity and authorization

Mutations derive the signed workspace identity on the server. Browser-supplied user or author IDs are ignored. Publishing requires the Doctor role, `thought.publish`, an owned canonical Doctor entity, and an active public author profile. A Thought stores the canonical `authorId`; feed responses resolve the current public profile projection so subsequent profile changes propagate.

The existing application still uses prototype browser authentication. `WorkspaceSessionBridge` converts that session to an HTTP-only signed development cookie through a bootstrap endpoint that is disabled in production. Replace it with the production session and organization-membership adapter before deployment.

## Persistence

The current repository is atomically persisted at `data/runtime/thoughts.json` (or `SURECURE_THOUGHTS_STORE_PATH`). Drafts, posts, Pulses, discussions, Keeps and follows survive refreshes and process restarts on a persistent single-host filesystem. This is suitable for the current prototype, but is not a horizontally safe production database. A production deployment must replace it with transactional database tables while retaining the API/service boundaries.

## Publishing rules

Canonical topics live in `src/config/thought-topics.ts`. Drafts may be incomplete. Publishing requires a 5–140 character title, at least 20 characters of plain-text body, and a canonical topic. Rendering uses React text nodes rather than untrusted HTML. Archive is ownership-checked and removes the post from all public queries.

Media controls are intentionally not rendered because the current repository has no general public media-storage service. Add media only through a validated public-media adapter; never embed base64 or verification documents.

Publishing and discussion mutations have bounded per-process rate limits. A multi-instance production deployment must move these counters to the shared infrastructure used by the production session/database adapters.
