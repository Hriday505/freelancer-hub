---

## ✅ docs/database.md (example)

```md
# Database

Database is managed via Prisma + MySQL.

## Prisma Models

### User

Fields:

- `id` (String cuid)
- `name` (optional)
- `email` (unique)
- `passwordHash`
- `createdAt`

### Task

Fields:

- `id` (String cuid)
- `title`
- `description` (optional)
- `status`
- `dueDate` (optional)
- `userId` (FK to User)
- `createdAt`

## Relations

- `User 1 -> many Task`
- `Task.userId` references `User.id`

## Suggested indexes (optional)

- index on `Task.userId` (important)
- index on `Task.createdAt`
- index on `Task.status`
```
