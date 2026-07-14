# JobPilot AI

JobPilot AI is a job search assistant for software developers. The current codebase already implements authentication, protected dashboard routes, resume parsing, AI-generated profile drafting, and final profile submission.

## Main Documentation

- Implementation flow: [docs/project-flow.md](docs/project-flow.md)

## Current Implemented Modules

- Register
- Login
- Logout
- Session-based route protection
- Resume PDF upload
- Resume text extraction
- Gemini profile draft generation
- Profile review and save

## Local Development

```bash
npm run dev
```

Open `http://localhost:3000`.

## Stack

- Next.js 16 App Router
- TypeScript
- React 19
- Prisma + PostgreSQL
- Tailwind CSS
- React Hook Form + Zod
- TanStack Query
- Gemini API
