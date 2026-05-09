# Task Management Dashboard (Full Stack)
A production-style full stack task management application built with React + Vite on the frontend and Node.js + Express + MongoDB on the backend.

## Features

- JWT authentication (register, login, logout, persistent sessions)
- Password hashing with bcrypt
- Protected routes on frontend and backend
- Full task CRUD (create, read, update, delete)
- Task status toggle (`pending` / `completed`)
- User-specific data isolation (each user only sees their own tasks)
- Task filters (`all`, `completed`, `pending`)
- Search + pagination
- Loading states + toast notifications
- Responsive SaaS-style dashboard UI

## Tech Stack

### Frontend

- React + Vite + JavaScript
- React Router DOM
- Axios with interceptors
- Tailwind CSS
- Context API for auth state
- React Hook Form + Zod validation

### Backend

- Node.js + Express
- MongoDB + Mongoose
- JWT auth
- bcrypt
- dotenv
- CORS
- Zod validation

## Project Structure

```text
task-management-dashboard/
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── routes/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── redux/
│   │   ├── utils/
│   │   ├── services/
│   │   └── styles/
│   └── ...
└── server/
    ├── controllers/
    ├── routes/
    ├── middleware/
    ├── models/
    ├── config/
    ├── utils/
    └── server.js
```

## Setup Instructions

## 1) Clone and enter project

```bash
git clone <your-repository-url>
cd task-management-dashboard
```

## 2) Backend setup

```bash
cd server
cp .env.example .env
npm install
```

Update `.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/task_dashboard
JWT_SECRET=replace-with-a-secure-long-secret
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
```

Run backend:

```bash
npm run dev
```

## 3) Frontend setup

```bash
cd ../frontend
cp .env.example .env
npm install
```

Update `.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Run frontend:

```bash
npm run dev
```

## API Documentation

## Auth APIs

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (protected)

## Task APIs (all protected)

- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`
- `PATCH /api/tasks/:id/status`

## Request/Response Standards

- Standard response envelope:
  - success: boolean
  - message: string
  - data / errors
- Correct status codes used (`200`, `201`, `400`, `401`, `404`, `409`, `500`)
- Backend performs schema validation and auth checks

## Production Notes

- Keep `JWT_SECRET` strong and rotated in real deployments.
- Prefer HTTPS and secure cookie/token transport in production.
- Add rate limiting and request logging before release.
- Add tests (unit + integration + e2e) for CI hardening.
