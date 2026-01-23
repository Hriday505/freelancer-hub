# FreelanerHub h1

A task management application to manage day to day task created wil next.js,tailwind,mysql,framermotion

# Freatures h2

1.Register and login and logout
2.task create ,update and delete
3.search task
4.filetr a task by cretaed date
5.search by task status
6.add a nes task

# Tech stack

1.npm 11.2.0
2.next.js 15.5.4
3.tailwind 3.4.0
4.mysql 8.4. 0
5.framermotion 12.26.1

# Getting started

Prerequisite
node.js 18+ (recomended 20+)
MYSQL 8+
npm

1.Clone and install
git clone <your-repo-url>
cd <your-project-folder>
npm install

2.Configure enviourment variable
create a .env file in the project root
cp .env.example .env

in .env you should have

DATABASE_URL="mysql://root:pass@1234@localhost:3306/freelancehub"
NEXTAUTH_SECRET="09f26e402586e2faa8da4c98a35f1b20d6b033c6097befa8cc5f0b4bc2c235d9"
NEXTAUTH_URL="http://localhost:3000"

TIP: Generate a secreat key
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

3.Setup database + run migration
make sure you have created a databse fisrt then run
npx prisma migrate dev --name init
npx prisma generate

4.Start the development server
npm run dev

open -> http://localhost:3000

# Scripts

App Scripts

npm run dev # Start dev server
npm run build # Build for production
npm run start # Start production server (after build)
npm run lint # Run ESLint

Prisma scripts (Database)

npx prisma studio # Visual DB UI in browser
npx prisma generate # Regenerate Prisma Client
npx prisma migrate dev # Create/apply migration in dev
npx prisma migrate reset # Reset DB (dev only, deletes data!)
npx prisma db push # Push schema changes without migrations (not recommended for prod)

# Folder Structure overview

app/
├─ (auth)/
│ ├─ login/
│ │ └─ page.tsx # Login page
│ ├─ register/
│ │ └─ page.tsx # User registration
│
├─ (app)/
│ ├─ layout.tsx # AppShell wrapper (sidebar + header)
│ ├─ dashboard/
│ │ └─ page.tsx # Dashboard overview
│ ├─ tasks/
│ │ └─ page.tsx # Tasks CRUD (search, filter, sort)
│ ├─ notes/
│ │ └─ page.tsx # Notes CRUD
│
├─ api/
│ ├─ auth/
│ │ └─ [...nextauth]/
│ │ └─ route.ts # NextAuth authentication
│ ├─ register/
│ │ └─ route.ts # User registration API
│ ├─ tasks/
│ │ └─ route.ts # Tasks API (CRUD)
│ ├─ notes/
│ │ └─ route.ts # Notes API (CRUD)
│
├─ page.tsx # Root redirect (login → dashboard)
├─ globals.css
│
components/
├─ layout/
│ ├─ AppShell.tsx # Main layout component
│ ├─ Header.tsx
│ ├─ Sidebar.tsx
│
├─ tasks/
│ ├─ TaskForm.tsx
│ ├─ TaskList.tsx
│ ├─ TaskItem.tsx
│
├─ ui/
│ ├─ Button.tsx
│ ├─ Input.tsx
│ └─ Modal.tsx
│
lib/
├─ prisma.ts # Prisma client singleton
├─ auth.ts # NextAuth configuration
├─ validators/
│ ├─ task.ts # Zod schemas for tasks
│ └─ auth.ts # Zod schemas for auth
├─ types/
│ └─ task.ts # Shared TypeScript types
│
prisma/
├─ schema.prisma # Database schema
├─ migrations/
│
middleware.ts # Route protection middleware

# Security & Authentication Summery

Authentication

Email + password authentication using NextAuth (Credentials Provider)

Passwords are hashed using bcrypt

Authentication session uses JWT strategy

Session data is stored securely in HttpOnly cookies

# Route Protection

Email + password authentication using NextAuth (Credentials Provider)

Passwords are hashed using bcrypt

Authentication session uses JWT strategy

Session data is stored securely in HttpOnly cookies

# Api Security

All protected API routes verify the active session using getServerSession

User ID is never trusted from the client

Every query enforces data ownership:

# Input Validation

All incoming API data is validated using Zod

Prevents malformed or malicious payloads

# Enviormental Security

Secrets are stored in environment variables

.env is excluded from version control

.env.example provided for setup

## Roadmap

### ✅ Done (MVP)

- Auth: Register + Login (NextAuth Credentials)
- Protected routes (middleware) + protected APIs (getServerSession)
- Dashboard layout (AppShell: Header + Sidebar)
- Tasks: Create / Read / Update / Delete (Prisma + MySQL)
- Tasks: Search + Filter + Sort (query params)
- Notes: API CRUD (basic)

### 🟡 Next (High priority)

- Notes UI page (CRUD + search)
- Dashboard widgets (counts: pending/in-progress/done, recent tasks/notes)
- Forgot password (email reset link)

### 🔜 Later (Nice to have)

- Google OAuth login
- Events module + calendar view
- Teams/workspaces + role-based access
- Testing (Jest/RTL + Playwright)
- Subscription/payments (Stripe)

## Decisions

- **NextAuth (Credentials)**
  - Simple, scalable auth for MVP, supports OAuth later (Google).
- **JWT Session strategy**
  - Avoid DB lookup on every request just for session validation.
- **Prisma + MySQL**
  - Type-safe database access and easy migrations.
- **Zod validation**
  - Prevents invalid payloads and keeps API safe.
- **Route groups: (auth) and (app)**
  - Clean separation between public and protected pages.
