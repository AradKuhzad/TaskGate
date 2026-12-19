# TaskGate

A multi-user task manager with authentication. Each user only sees and edits their own tasks.

## Features
- Sign up and log in
- Passwords hashed with `crypto.scrypt` (salted)
- Random session tokens stored in an HttpOnly cookie
- Per-user tasks: create, list, toggle, delete
- Access to another user's task returns an error

## Tech Stack
HTML, CSS, JavaScript, Node.js, Express, SQLite (`node:sqlite`)

## Getting Started
```bash
npm install
node server.js
```
Open http://localhost:3000

## API
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/signup | Create an account |
| POST | /api/login | Log in |
| POST | /api/logout | Log out |
| GET | /api/tasks | List my tasks |
| POST | /api/tasks | Create a task |
| PATCH | /api/tasks/:id | Toggle done |
| DELETE | /api/tasks/:id | Delete a task |

## Database
- `users(id, email, password_hash, salt)`
- `sessions(token, user_id, expires_at)`
- `tasks(id, title, done, user_id)`

## Security Notes
- Passwords are never stored in plain text
- Password comparison uses `crypto.timingSafeEqual`
- Every task query is filtered by `user_id`
