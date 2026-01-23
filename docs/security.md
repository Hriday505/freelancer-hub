# Security

## Session strategy

- NextAuth JWT session strategy.
- Session cookie is HttpOnly.

## Route protection

### Pages

- `middleware.ts` prevents accessing protected pages without login.

### API

- All protected API routes check session via `getServerSession`.
- If not logged in → `401`.

## Ownership rules (most important)

- Client never sends `userId`
- Backend always uses `session.user.id`
- Fetch tasks:
  - `where: { userId: sessionUserId }`
- Update/delete tasks:
  - `where: { id, userId: sessionUserId }`
    This prevents users from editing others’ tasks.

## XSS notes (frontend)

- Avoid `dangerouslySetInnerHTML`
- Validate and sanitize user content if you ever support rich text notes

## CSRF notes

- NextAuth cookie sessions provide protection patterns, but still:
  - Use POST/PATCH/DELETE for mutations
  - Prefer server session checks
