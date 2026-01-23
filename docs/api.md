# API Documentation

All responses follow:

- success response: `{ success: true, data: ... }`
- error response: `{ success: false, message: string }`

---

## Auth

### POST /api/register

Registers a user.

**Auth required:** No

**Request body**

```json
{
  "name": "John",
  "email": "john@gmail.com",
  "password": "StrongPass123!"
}
```
