# Full-Stack Node.js + React App

A full-stack web application with a **Node.js/Express** backend (JWT authentication) and a **React + Vite** frontend.

---

## Project Structure

```
nodejs/
├── backend/    # Express REST API
└── frontend/   # React + Vite SPA
```

---

## Getting Started

### Prerequisites

- Node.js >= 18
- npm

### 1. Backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```env
JWT_SECRET=your_jwt_secret
REFRESH_SECRET=your_refresh_secret
NODE_ENV=development
```

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Backend runs at: `http://localhost:3000`

---

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## Backend API Routes

Base URL: `http://localhost:3000`

| Method | Route         | Auth Required | Role  | Description                        |
|--------|---------------|---------------|-------|------------------------------------|
| GET    | `/`           | Yes           | Any   | Home — returns greeting + user info |
| GET    | `/users`      | No            | -     | List all users                     |
| POST   | `/login`      | No            | -     | Login, returns access token        |
| POST   | `/signup`     | No            | -     | Register a new user                |
| POST   | `/refresh`    | No (cookie)   | -     | Refresh access token via cookie    |
| PUT    | `/modifyuser` | Yes           | Admin | Update a user's role               |

### Request / Response Examples

**POST `/login`**
```json
// Request body
{ "username": "alice", "password": "secret" }

// Response
{ "accessToken": "<jwt>" }
```

**POST `/signup`**
```json
// Request body
{ "username": "bob", "password": "secret" }

// Response (201)
{ "accessToken": "<jwt>" }
```

**PUT `/modifyuser`** *(Admin only)*
```json
// Request body
{ "userId": "2", "role": "admin" }

// Response
{ "message": "User role updated", "user": { ... } }
```

> Protected routes require `Authorization: Bearer <accessToken>` header.
> The refresh token is stored as an `httpOnly` cookie.

---

## Frontend Routes

Base URL: `http://localhost:5173`

| Path         | Access     | Description              |
|--------------|------------|--------------------------|
| `/`          | Public     | Home page                |
| `/login`     | Public     | Login form               |
| `/signup`    | Public     | Registration form        |
| `/users`     | Public     | List of users            |
| `/dashboard` | Protected  | User dashboard (login required) |
| `*`          | -          | Redirects to `/`         |

---

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Backend  | Node.js, Express 5, JWT, dotenv     |
| Frontend | React 19, React Router 7, Vite 8    |
| Auth     | JWT (access token) + httpOnly cookie (refresh token) |
