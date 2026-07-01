# TaskForge API

A scalable REST API with JWT authentication, role-based access control (user/admin), and full CRUD for tasks. Built with **Node.js, Express, and MongoDB (Mongoose)**.

## Features

- User registration & login with **bcrypt** password hashing and **JWT** authentication
- Role-based access control (`user` vs `admin`)
- Full CRUD for tasks, scoped to the owner (admins see everything)
- API versioning (`/api/v1`)
- Centralized error handling with clean, consistent JSON responses
- Request validation with `express-validator`
- Swagger/OpenAPI documentation at `/api-docs`
- Security hardening: `helmet`, CORS allow-list, rate limiting on auth routes, Mongo query sanitization
- Pagination and filtering on the task list endpoint

## Tech Stack

Node.js · Express · MongoDB · Mongoose · JWT · bcryptjs · express-validator · Swagger

## Project Structure

```
backend/
├── server.js                # Entry point
├── app.js                   # Express app & middleware wiring
├── src/
│   ├── config/db.js         # MongoDB connection
│   ├── models/              # Mongoose schemas (User, Task)
│   ├── controllers/         # Route handlers
│   ├── routes/               # Express routers + Swagger annotations
│   ├── middleware/          # auth, validation, error handling
│   ├── docs/swagger.js      # Swagger/OpenAPI config
│   └── utils/                # generateToken, ApiError
└── .env.example
```

## Getting Started

```bash
cd backend
npm install
cp .env.example .env   # then fill in MONGO_URI and JWT_SECRET
npm run dev             # starts with nodemon on http://localhost:5000
```

Requires a running MongoDB instance — either local (`mongodb://127.0.0.1:27017/taskforge`) or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster.

Once running:
- API base URL: `http://localhost:5000/api/v1`
- Swagger docs: `http://localhost:5000/api-docs`
- Health check: `GET /api/v1/health`

## API Overview

| Method | Endpoint              | Access        | Description              |
|--------|------------------------|---------------|---------------------------|
| POST   | `/api/v1/auth/register`| Public        | Create an account         |
| POST   | `/api/v1/auth/login`   | Public        | Log in, receive a JWT     |
| GET    | `/api/v1/auth/me`      | Private       | Get current user profile  |
| GET    | `/api/v1/tasks`        | Private       | List tasks (paginated)    |
| POST   | `/api/v1/tasks`        | Private       | Create a task              |
| GET    | `/api/v1/tasks/:id`    | Private       | Get a single task          |
| PUT    | `/api/v1/tasks/:id`    | Private       | Update a task               |
| DELETE | `/api/v1/tasks/:id`    | Private       | Delete a task               |

All private routes require `Authorization: Bearer <token>`.

To make a user an `admin`, update their role directly in MongoDB (open registration only ever creates `user` accounts by design, to keep privilege escalation out of the public API).

## Scalability Notes

- **Stateless auth** (JWT) means the API can be horizontally scaled behind a load balancer with no session affinity needed.
- **Indexes** on `Task.owner` + `Task.status` keep the most common queries fast as data grows.
- **Pagination** on list endpoints avoids unbounded payloads.
- For higher scale: add **Redis** for token blocklisting / caching hot queries, move to a **microservice split** (auth service vs task service) behind an API gateway, and put MongoDB behind **replica sets / sharding** once a single node's write throughput becomes the bottleneck.
- Structure is modular (routes → controllers → models), so new entities can be added as a new model/controller/route triplet without touching existing code.
