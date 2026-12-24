# AccessHub
### User Management & Role-Based Access Control (RBAC)

AccessHub is a user management system built with Node.js, Express.js, and SQLite. It focuses on authentication, session management, and role-based authorization.

The project aims to provide a secure and structured way to manage users and control access to application resources.

## Features

### Authentication
- User registration
- User login
- Password hashing using Node.js Crypto (`scrypt`)
- Session-based authentication
- Session expiration

### Authorization (RBAC)
- Guest, User, and Admin roles
- Role-based access control
- Protected routes
- Admin-only endpoints

### User Management
- View personal profile
- Update personal profile
- View all registered users (Admin)
- Delete users (Admin)
- Change user roles (Admin)

### Admin Dashboard
- Dedicated admin interface
- User management
- Administrative access control

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| Express.js | Backend framework |
| SQLite | Database |
| JavaScript | Application logic |
| HTML / CSS | Frontend |
| Node.js Crypto | Password hashing and token generation |

## User Roles

| Permission | Guest | User | Admin |
|---|:---:|:---:|:---:|
| Sign up | ✓ | — | — |
| Login | ✓ | — | — |
| View own profile | — | ✓ | ✓ |
| Update own profile | — | ✓ | ✓ |
| View all users | — | — | ✓ |
| Delete other users | — | — | ✓ |
| Change user roles | — | — | ✓ |
| Access admin dashboard | — | — | ✓ |

## Project Structure

```text
AccessHub/
├── Backend/
│   ├── server.js
│   └── middleware/
├── Database/
│   ├── database.js
│   └── schema.sql
├── Frontend/
│   ├── login.html
│   ├── register.html
│   ├── profile.html
│   └── admin.html
└── README.md
```

*The project structure may change during development.*

## Project Goals

- Understand authentication and authorization.
- Implement role-based access control.
- Design relational database schemas.
- Build RESTful APIs.
- Practice backend and frontend integration.
- Learn how to protect resources and manage user permissions.

## Project Status

**In Development**

AccessHub is an educational project developed as part of a practical backend development challenge.