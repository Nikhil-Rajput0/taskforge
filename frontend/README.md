# TaskForge — Frontend

React + Vite frontend for the TaskForge API. A dark, "workshop at night" visual identity — hand-crafted CSS (no UI framework), with the priority level shown as a wax-seal-style badge and status shown as terminal-style pills, tying the visual language back to the idea of a work order moving through a shop floor.

## Features

- Email/password auth (register + login) backed by the TaskForge API's JWT tokens
- Protected dashboard route — redirects to `/login` if not authenticated
- Full task CRUD: create, edit, delete, filter by status
- Role-aware dashboard copy (`admin` sees "all tasks", `user` sees their own)
- Toast notifications for success/error states
- Fully responsive, keyboard-focus-visible, respects `prefers-reduced-motion`

## Tech Stack

React 18 · React Router · Axios · Vite · Custom CSS design system (Fraunces + Inter + JetBrains Mono)

## Getting Started

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
```

By default the app talks to `http://localhost:5000/api/v1`. To point at a different backend URL, create a `.env` file:

```
VITE_API_URL=http://localhost:5000/api/v1
```

## Structure

```
frontend/src/
├── api/            # axios instance + auth/task API calls
├── context/         # AuthContext (login/register/logout/session)
├── components/      # TaskCard, TaskFormModal, Toast
├── pages/            # Login, Register, Dashboard
└── styles/           # tokens.css (design tokens), app.css (components)
```

## Design notes

- **Palette**: charcoal/graphite background (`#14161c`), ember-orange primary accent (`#ff6b35`), hammered-copper secondary accent (`#c9a15a`) — a forge/workshop feel rather than a generic SaaS blue.
- **Type**: Fraunces (display serif) for headings, Inter for body copy, JetBrains Mono for status pills, role tags, and metadata — the monospace nods to the API/terminal side of the project.
- **Signature element**: priority is shown as a small stamped "seal" circle on each task card rather than a plain colored dot or text badge.
