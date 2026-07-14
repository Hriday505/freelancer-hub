# JobPilot AI Project Flow

## Purpose

This document explains how the current JobPilot AI codebase works today, especially the implemented flow from authentication to profile submission. It is based on the actual code in the repository, not only the planned product vision.

## Current Build Status

Implemented now:

- Auth: register, login, logout, session-based protection
- Profile setup: upload PDF resume, extract text, generate AI draft, review draft, save profile
- Dashboard protection: authenticated users can access dashboard routes
- Database health check

Planned but not implemented yet:

- Job management
- AI job analysis
- Application tracker
- Message generator
- Chrome extension
- Dashboard analytics

## Tech Stack In Use

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui components
- Prisma with PostgreSQL
- Custom session auth built on Prisma + cookies
- React Hook Form + Zod
- TanStack Query
- Gemini API
- `pdf-parse` for resume parsing

## Real Route Structure

The project uses Next.js route groups. The folders `(auth)` and `(dashboard)` organize pages but do not appear in the URL.

- `app/(auth)/login/page.tsx` -> `/login`
- `app/(auth)/register/page.tsx` -> `/register`
- `app/(dashboard)/dashboard/page.tsx` -> `/dashboard`
- `app/(dashboard)/profile/page.tsx` -> `/profile`
- `app/(dashboard)/profile/review/page.tsx` -> `/profile/review`

API route handlers:

- `app/api/auth/register/route.ts`
- `app/api/auth/login/route.ts`
- `app/api/auth/logout/route.ts`
- `app/api/auth/me/route.ts`
- `app/api/profile/route.ts`
- `app/api/profile/extract-resume/route.ts`
- `app/api/profile/generate-draft/route.ts`
- `app/api/health/db/route.ts`

## High-Level User Flow

Current implemented flow:

1. User registers at `/register`.
2. User logs in at `/login`.
3. Login creates a server-side session and browser cookie.
4. Protected layout allows access to `/dashboard` and `/profile`.
5. User opens `/profile`.
6. User uploads a resume PDF.
7. Server extracts resume text.
8. Server sends resume text to Gemini to create a structured profile draft.
9. Draft is stored temporarily in `sessionStorage`.
10. User is redirected to `/profile/review`.
11. User edits the draft and submits the final profile.
12. Server validates and upserts the profile in PostgreSQL.
13. User is redirected to `/dashboard`.

## Auth Flow

### 1. Register flow

Page entry:

- `app/(auth)/register/page.tsx` renders `RegisterForm`.

Client form:

- `features/auth/components/RegisterForm.tsx`
- Uses `react-hook-form` with `regsiterSchema` from `lib/validations/auth.ts`
- On submit it calls `registerUser()` from `features/auth/api/auth-api.ts`
- If successful it redirects to `/login`

Client API helper:

- `registerUser()` sends `POST /api/auth/register`
- JSON body: `name`, `email`, `password`

Server route:

- `app/api/auth/register/route.ts`
- Validates body with Zod
- Checks if email already exists
- Hashes password using `bcryptjs`
- Creates `User` row with Prisma
- Returns success JSON

Password utilities:

- `lib/auth/password.ts`
- `hashPassword()` hashes with 12 salt rounds
- `comparePassword()` checks login password against stored hash

### 2. Login flow

Page entry:

- `app/(auth)/login/page.tsx` renders `LoginForm`

Client form:

- `features/auth/components/login-form.tsx`
- Uses `react-hook-form` with `loginSchema`
- On submit it calls `loginUser()`
- On success it redirects to `/dashboard`

Client API helper:

- `loginUser()` sends `POST /api/auth/login`

Server route:

- `app/api/auth/login/route.ts`
- Validates email/password with Zod
- Finds user by email through Prisma
- Rejects login if user does not exist or has no password
- Compares plain password with hashed password
- Creates a session using `createSession(user.id)`
- Stores raw token in an `httpOnly` cookie named `jobpilot_session`

Session creation:

- `lib/auth/session.ts`
- Generates a random token
- Hashes token with SHA-256
- Stores only the hashed token in Prisma `Session`
- Returns the raw token to be placed in the cookie

### 3. Protected dashboard flow

Protected layout:

- `app/(dashboard)/layout.tsx`

How protection works:

1. Layout calls `getCurrentUser()`
2. `getCurrentUser()` reads the `jobpilot_session` cookie
3. It passes the raw cookie token into `getSessionByToken()`
4. `getSessionByToken()` hashes it and looks up the Prisma `Session`
5. If session is expired, it deletes it and returns `null`
6. If no valid user is found, layout redirects to `/login`

User helper:

- `lib/auth/current-user.ts`

### 4. Logout flow

Client:

- `features/auth/components/logout-button.tsx`
- Calls `logoutUser()`
- Redirects to `/login`

Server:

- `app/api/auth/logout/route.ts`
- Reads the auth cookie
- Deletes the matching Prisma session
- Deletes the cookie

### 5. Auth validation rules

Defined in:

- `lib/validations/auth.ts`

Rules:

- Register requires name, valid email, password length >= 8
- Login requires valid email and non-empty password
- Email is trimmed and lowercased before use

## Profile Setup Flow

### 1. Profile start page

Page entry:

- `app/(dashboard)/profile/page.tsx`
- Renders `ProfileSetupFlow`

Main client component:

- `features/profile/components/profile-setup-flow.tsx`

Responsibilities:

- Accept a PDF file from the user
- Call resume extraction API
- Call AI draft generation API
- Save the generated draft in browser `sessionStorage`
- Redirect to `/profile/review`

Temporary browser storage:

- Key used: `job_profile_draft`

### 2. Resume extraction flow

Client helper:

- `features/profile/api/profile-api.ts`
- `extractResume(file)` builds `FormData` and sends `POST /api/profile/extract-resume`

Server route:

- `app/api/profile/extract-resume/route.ts`

Server checks:

- User must be logged in
- Uploaded field must be a real file
- File must be a PDF
- File size must be <= 5MB

PDF parsing:

- Reads the file into a buffer
- Uses `PDFParse`
- Extracts text
- Trims the text
- Rejects resume text shorter than 100 characters

Success output:

- JSON with `resumeText`

### 3. AI draft generation flow

Client helper:

- `generateProfileDraft(resumeText)` in `features/profile/api/profile-api.ts`
- Sends `POST /api/profile/generate-draft`

Input validation:

- `lib/validations/resumedraft.ts`
- `resumeDraftInputSchema` requires resume text length from 100 to 20000 characters

Server route:

- `app/api/profile/generate-draft/route.ts`

What happens on the server:

1. Confirms user is logged in
2. Validates request body
3. Builds prompt with `buildProfileDraftPrompt()`
4. Sends prompt to Gemini through `generateGeminiText()`
5. Parses the returned text as JSON
6. Merges the original `resumeText` into the final draft
7. Validates final draft using `profileDraftOutputSchema`
8. Returns validated draft to the client

AI helper files:

- `lib/ai/prompts/profile-draft-prompt.ts`
- `lib/ai/gemini.ts`

Gemini environment variables:

- `GEMINI_API_KEY`
- `GEMINI_MODEL` optional, defaults to `gemini-2.0-flash`

### 4. Review page flow

Page entry:

- `app/(dashboard)/profile/review/page.tsx`

What this page does:

1. Reads `job_profile_draft` from `sessionStorage`
2. Parses JSON
3. Validates the stored object with `profileDraftOutputSchema`
4. Redirects back to `/profile` if draft is missing or invalid
5. Renders `profile-review-form.tsx`

### 5. Review form and submit flow

Form component:

- `features/profile/components/profile-review-form.tsx`

Form behavior:

- Uses `react-hook-form`
- Uses `profileReviewSchema`
- Pre-fills the form from the AI-generated draft
- Converts string arrays into comma-separated text for easier editing
- On submit it converts comma-separated fields back into arrays
- Builds a `ProfileInput` object
- Calls `saveProfile()`
- Clears `job_profile_draft`
- Redirects to `/dashboard`

Review validation:

- `lib/validations/profile-review.ts`

Important review requirements:

- Full name and professional title are required
- Resume text must be 100 to 20000 characters
- Target roles and target countries are required at review time
- Career goal must be at least 20 characters
- URL fields must be valid URLs if filled

### 6. Save profile flow

Client helper:

- `saveProfile()` in `features/profile/api/profile-api.ts`
- Sends `POST /api/profile`

Server route:

- `app/api/profile/route.ts`

Server behavior:

1. Confirms user is logged in
2. Validates the submitted profile with `profileSchema`
3. Maps validated input into `profileData`
4. Uses `prisma.profile.upsert()`
5. If profile exists for the user, update it
6. If not, create a new profile row tied to `userId`

Database write result:

- One `Profile` row per `User`
- Enforced by `userId @unique` in Prisma schema

### 7. Fetch profile flow

Also implemented:

- `GET /api/profile`

What it does:

- Requires login
- Finds current user profile by `userId`
- Returns selected profile fields

## Database Flow

### Prisma setup

File:

- `lib/prisma.ts`

How it works:

- Creates a PostgreSQL `pg` connection pool from `DATABASE_URL`
- Wraps the pool with `PrismaPg`
- Creates a singleton Prisma client
- Reuses the client in development to avoid multiple instances

### Main tables used in the current flow

`User`

- Stores account identity
- Stores hashed password for email/password auth

`Session`

- Stores hashed session tokens
- Connects login cookie to a user

`Profile`

- Stores the reviewed and saved developer profile
- Includes resume text and structured skill arrays

## Validation Layers

The app validates data in multiple places:

Client-side:

- `react-hook-form`
- Zod resolvers in login, register, and profile review forms

Server-side:

- Auth route validation
- Resume draft validation
- Final profile validation
- File type and file size checks for uploads

This is good because browser validation can be bypassed, but server validation cannot.

## Data Movement Summary

### Register

Browser form -> client fetch helper -> `/api/auth/register` -> Zod validation -> password hashing -> Prisma `User`

### Login

Browser form -> client fetch helper -> `/api/auth/login` -> Zod validation -> Prisma `User` lookup -> password compare -> Prisma `Session` -> `httpOnly` cookie

### Protected page access

Browser cookie -> `getCurrentUser()` -> Prisma `Session` lookup -> dashboard layout allows or redirects

### Profile draft

PDF file -> `/api/profile/extract-resume` -> extracted text -> `/api/profile/generate-draft` -> Gemini JSON draft -> `sessionStorage`

### Final profile save

Review form -> comma text converted to arrays -> `/api/profile` -> Zod validation -> Prisma `Profile.upsert()`

## Responsibility Split

Frontend:

- Render forms and pages
- Collect user input
- Show validation errors
- Handle redirects
- Store temporary AI draft in `sessionStorage`

API/server:

- Authenticate the user
- Validate all submitted data
- Parse PDFs
- Call Gemini
- Manage session cookies
- Write/read from database

Database:

- Persist users
- Persist sessions
- Persist final profile

AI:

- Converts raw resume text into structured draft fields
- Does not save data directly

## Important Current Observations

These are useful to keep in mind while documenting the project:

- The current app uses custom cookie + Prisma session auth, not full NextAuth/Auth.js flows yet.
- The home page and README are still starter placeholders and do not describe the real project.
- The current implemented product flow stops after profile submission and dashboard access.
- `features/profile/components/profile-review-form copy.tsx` looks like an unused duplicate component.
- The profile draft is stored only in browser `sessionStorage`, so refreshing too late or switching browsers loses it.
- Resume upload currently extracts text only; it does not save the original PDF file.
- `Profile` schema has more fields than the currently saved form uses, so some planned data is not yet collected.

## Suggested Documentation Rule For Future Features

For each new module, document it in this order:

1. Purpose
2. User flow
3. Page/component flow
4. API flow
5. Validation rules
6. Database writes and reads
7. Security rules
8. Failure cases
9. Files involved

## Short File Map

Auth files:

- `features/auth/components/RegisterForm.tsx`
- `features/auth/components/login-form.tsx`
- `features/auth/components/logout-button.tsx`
- `features/auth/api/auth-api.ts`
- `app/api/auth/*`
- `lib/auth/*`
- `lib/validations/auth.ts`

Profile files:

- `features/profile/components/profile-setup-flow.tsx`
- `features/profile/components/profile-review-form.tsx`
- `features/profile/api/profile-api.ts`
- `app/api/profile/*`
- `lib/validations/profile.ts`
- `lib/validations/profile-review.ts`
- `lib/validations/resumedraft.ts`
- `lib/ai/*`

Core infrastructure:

- `app/layout.tsx`
- `app/(dashboard)/layout.tsx`
- `components/providers/query-provider.tsx`
- `lib/prisma.ts`
- `prisma/schema.prisma`
