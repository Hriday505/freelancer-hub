# App Flow & Architecture (Step-by-step)

This document explains how the app works from the moment a user visits the website,
including auth flow, route protection, and backend API flow.

## 1) High-level system overview

Client (Browser / React UI)
|
| fetch() / NextAuth signIn()
v
Next.js App Router (Routes + Server + API)
|
| Prisma Client
v
MySQL Database

---

## 2) App Entry Flow (Home Route `/`)

### Goal

When user opens the site:

- If logged in → go to Dashboard
- If not logged in → go to Login

### Flowchart

[User visits "/"]
|
v
Server runs app/page.tsx (HomePage)

---

## 3) Register Flow (`/register` + POST `/api/register`)

[User fills register form]
|
v
POST /api/register (name, email, password)
|
v
Zod validation (registerSchema)
|
v
Check email exists in DB?
|
+----+------------------+
| exists? |
+----+------------------+
| Yes | No
v v
return 409 (Email used) bcrypt.hash(password)
|
v
prisma.user.create()
|
v
return 201 (user created)

### Then (client-side)

After success:

- frontend calls `signIn("credentials")` to auto-login
- redirects to `/dashboard` or `/tasks`

### Key files

- `app/(auth)/register/page.tsx`
- `app/api/register/route.ts`
- `prisma/schema.prisma` (User model)

### Security notes

- Password is never stored directly
- Only `passwordHash` is stored
- Email is unique

--

## 4) Login Flow (NextAuth Credentials)

### Flowchart

[User submits email + password]
|
v
signIn("credentials", { email, password })
|
v
POST /api/auth/callback/credentials (NextAuth internal)
|
v
Credentials.authorize()
|
v
prisma.user.findUnique(email)
|
v
bcrypt.compare(password, passwordHash)
|
+----+------------------+
| valid? |
+----+------------------+
| No | Yes
v v
return null return user object { id, email, name }
|
v
NextAuth creates JWT token (session strategy = "jwt")
|
v
JWT stored in secure HttpOnly cookie
|
v
Client redirected / pushed to "/dashboard"

### Key files

- `app/api/auth/[...nextauth]/route.ts`
- `lib/auth.ts` (AuthOptions)
- Login UI: `app/(auth)/login/page.tsx`

## 5) Route Protection Flow (middleware + layouts)

### Goal

No one can access `/dashboard`, `/tasks`, `/notes` without login.

### Flowchart

[User visits /tasks or /dashboard]
|
v
middleware.ts runs first
|
v
Is session cookie valid?
|
+----+------------------+
| authenticated? |
+----+------------------+
| No | Yes
v v
redirect to /login allow request

### Key file

- `middleware.ts`

### Why this is important

Even if someone types `/tasks` manually, they get blocked.

## 6) API Protection + User Isolation (MOST IMPORTANT)

### Goal

Even if someone calls the API directly, they must:

1. Be logged in
2. Only access their own tasks/notes

### Standard backend rule

✅ Never trust `userId` coming from the client.
Always use:

- `const session = await getServerSession(AuthOptions)`
- `const userId = session.user.id`
