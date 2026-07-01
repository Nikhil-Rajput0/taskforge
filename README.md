# TaskForge

Full-stack submission for the **Backend Developer (Intern) — Project Assignment**.

A scalable REST API (Node.js + Express + MongoDB) with JWT auth and role-based access control, paired with a polished React frontend for testing the API.

```
taskforge/
├── backend/     # Node.js + Express + MongoDB API  →  see backend/README.md
└── frontend/    # React + Vite UI                    →  see frontend/README.md
```

## Quick start

**1. Backend**
```bash
cd backend
npm install
cp .env.example .env    # fill in MONGO_URI + JWT_SECRET
npm run dev              # http://localhost:5000
```
Swagger docs: `http://localhost:5000/api-docs`

**2. Frontend**
```bash
cd frontend
npm install
npm run dev               # http://localhost:5173
```

Open `http://localhost:5173`, register an account, and start creating tasks. The API base URL defaults to `http://localhost:5000/api/v1` — override with `VITE_API_URL` in a frontend `.env` if needed.

## What's covered against the assignment brief

- ✅ Registration/login with bcrypt hashing + JWT
- ✅ Role-based access (`user` vs `admin`)
- ✅ Full CRUD on a secondary entity (`Task`)
- ✅ API versioning (`/api/v1`), centralized error handling, request validation
- ✅ Swagger/OpenAPI docs at `/api-docs`
- ✅ MongoDB schema via Mongoose (`User`, `Task`)
- ✅ React frontend: register/login, protected dashboard, JWT-authenticated requests, CRUD UI, success/error messaging
- ✅ Security: helmet, CORS allow-list, rate limiting on auth routes, Mongo query sanitization, input validation
- ✅ Scalable, modular project structure (routes → controllers → models) — see backend/README.md for the scalability write-up

## Deploying

- **Backend**: any Node host (Render, Railway, Fly.io) + MongoDB Atlas free tier.
- **Frontend**: Vercel/Netlify, pointing `VITE_API_URL` at the deployed backend.
