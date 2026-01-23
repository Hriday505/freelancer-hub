# Architecture

## Routing structure

- Public routes: `(auth)`
  - `/login`
  - `/register`
- Protected routes: `(app)`
  - `/dashboard`
  - `/tasks`
  - `/notes`

Route groups are used so URLs stay clean but code stays organized.

## AppShell layout

`app/(app)/layout.tsx` wraps all protected pages with:

- Header
- Sidebar
- Page content (`children`)

This ensures consistent UI across dashboard/tasks/notes.

## Auth strategy

- NextAuth Credentials Provider (email + password)
- Session strategy: JWT
- JWT stores user id in token (callbacks add `token.id` and `session.user.id`)

## Route protection

### Pages

- `middleware.ts` blocks unauthenticated users from:
  - `/dashboard`
  - `/tasks`
  - `/notes`

### APIs

- Every protected API route checks session using:
  - `getServerSession(AuthOptions)`
- If no session → return `401 Unauthorized`
