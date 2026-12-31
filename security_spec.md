# Security Specification — lovish-games Firestore Rules

## 1. Data Invariants
1. Every document in `/games/{gameId}` must have `visibility == 'public'` and a valid `https://` or `http://` `embedUrl` (max 1000 chars).
2. Document IDs (`gameId`, `userId`) must match `^[a-zA-Z0-9_\-]+$` and be at most 128 characters.
3. Only a verified admin (`request.auth.token.email_verified == true` and either email `lovishm875@gmail.com` or an existing `/admins/{uid}` marker) can create, update, or delete `/games/{gameId}`.
4. On `create`, `ownerId` must equal `request.auth.uid`, and `createdAt`/`updatedAt` must equal `request.time`.
5. On `update`, `ownerId` and `createdAt` are immutable, `updatedAt` must equal `request.time`, and only explicit allowlisted fields may change via `affectedKeys().hasOnly(...)`.
6. `allowPermissions` must be a list of at most 8 items containing only approved iframe permission names.
7. `/admins/{userId}` is strictly read-only to the matching user or an admin; all client writes and list queries are denied.
8. Any visitor may read public games (`get` and `list` restricted to `resource.data.visibility == 'public'`).

## 2. The "Dirty Dozen" Payloads (All Must Return PERMISSION_DENIED)
1. Unauthenticated `create` on `/games/g1` with valid game payload.
2. Authenticated non-admin `create` on `/games/g1` with valid game payload.
3. Spoofed admin email (`lovishm875@gmail.com`) with `email_verified: false` creating `/games/g1`.
4. Admin `create` with shadow field `{ isFeatured: true }` (blocked by `hasOnly`).
5. Admin `create` with `embedUrl: "javascript:alert(1)"` (blocked by URL regex).
6. Admin `create` with `ownerId: "someone-else"` (blocked by identity integrity check).
7. Admin `create` with client-forged `createdAt` timestamp not equal to `request.time`.
8. Admin `create` with invalid `gameId` (`"bad/id$with!junk"` or >128 chars).
9. Admin `create` with unapproved iframe permission `["camera"]` in `allowPermissions`.
10. Admin `update` changing immutable `ownerId` or `createdAt`.
11. Admin `update` with `title` exceeding 80 chars or non-string `title`.
12. Any client `create`, `update`, or `delete` on `/admins/{uid}`.
