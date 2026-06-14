# WorkHub — MERN Freelance Marketplace

A full-stack, Upwork-style freelance marketplace built with the **MERN** stack
(MongoDB, Express, React, Node) and a carefully crafted, modern SaaS UI.

> Clients post jobs → freelancers submit proposals → clients accept the best one.

---

## ✨ Features

- **JWT authentication** with two roles: `client` and `freelancer`
- **Job marketplace** — browse, full-text search, filter by category / budget type / experience level, sort, and paginate
- **Job detail** pages with a polished proposal-submission flow
- **Post a job** (clients) with skills, budget type, experience level
- **Proposals** — freelancers apply; clients review, accept or reject (accepting auto-rejects the rest and moves the job to *in progress*)
- **Talent directory** — browse and search freelancers
- **Public profiles** with inline editing for your own account
- **Role-aware dashboard** — clients manage postings & proposals; freelancers track applications
- **Design system** — Tailwind tokens, soft shadows, Framer Motion animations, skeleton loaders, toasts, fully responsive

## 🧱 Tech stack

| Layer    | Tech |
|----------|------|
| Frontend | React 18, Vite, React Router, Tailwind CSS, Framer Motion, lucide-react, axios, react-hot-toast |
| Backend  | Node, Express, Mongoose, JWT, bcryptjs |
| Database | MongoDB |

---

## 🚀 Getting started

### Prerequisites
- Node.js 18+
- MongoDB running locally (`mongodb://127.0.0.1:27017`) **or** a MongoDB Atlas URI

### 1. Backend

```bash
cd server
npm install
cp .env.example .env      # then edit values if needed
npm run seed              # creates demo users, jobs & proposals
npm run dev               # starts API on http://localhost:5000
```

### 2. Frontend

```bash
cd client
npm install
npm run dev               # starts app on http://localhost:5173
```

The Vite dev server proxies `/api` → `http://localhost:5000`, so no CORS config is needed in development.

---

## 🔑 Demo accounts

After running `npm run seed` (password for all: **`password123`**):

| Role       | Email                    |
|------------|--------------------------|
| Client     | `client@workhub.dev`     |
| Freelancer | `freelancer@workhub.dev` |

Log in as the **client** to manage job postings and review proposals; log in as
the **freelancer** to apply to jobs and track your proposals. The login page
also has one-click "Use client / Use freelancer" buttons.

---

## 📁 Project structure

```
FreeJob/
├── server/                  # Express + MongoDB API
│   └── src/
│       ├── config/db.js
│       ├── models/          # User, Job, Proposal
│       ├── controllers/     # auth, job, proposal, user
│       ├── middleware/      # auth (protect/authorize), error handlers
│       ├── routes/
│       ├── seed.js          # demo data
│       └── index.js         # app entrypoint
└── client/                  # React + Vite + Tailwind
    └── src/
        ├── api/client.js    # axios instance + JWT interceptor
        ├── context/         # AuthContext
        ├── components/      # Navbar, Footer, JobCard, Avatar, etc.
        ├── pages/           # Home, Jobs, JobDetail, PostJob, Talent,
        │                    # Profile, Dashboard, Login, Register, NotFound
        ├── lib/format.js
        └── App.jsx          # routes
```

## 🔌 API overview

```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me

GET    /api/jobs                 # search, filter, sort, paginate
GET    /api/jobs/:id
POST   /api/jobs                 # client only
PUT    /api/jobs/:id             # owner only
DELETE /api/jobs/:id             # owner only
GET    /api/jobs/mine/posted     # client's own jobs
GET    /api/jobs/:jobId/proposals# owner only

POST   /api/proposals            # freelancer only
GET    /api/proposals/mine
PUT    /api/proposals/:id/status # owner accepts/rejects

GET    /api/users/freelancers    # browse talent
GET    /api/users/:id
PUT    /api/users/profile        # update own profile
```

---

Built as a demonstration of a production-shaped MERN application with a strong
focus on UI/UX.
