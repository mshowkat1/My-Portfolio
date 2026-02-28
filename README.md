# Interview Simulation Platform (MVP)

A full-stack interview preparation app with authentication, profile setup, interview question flow, rule-based scoring, and reporting dashboard.

## Tech Stack
- **Frontend:** Next.js 14 (App Router), TailwindCSS
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Auth:** JWT + bcrypt password hashing

## Features
1. Register/Login using JWT auth
2. User setup (specialization, experience level, company type, country)
3. Interview engine (5-10 questions, one-by-one flow)
4. Rule-based scoring for each answer:
   - length
   - keyword matching
   - structure detection (bullet points / numbering)
5. Final report dashboard with technical, communication, and overall scores
6. Seed script with 10 Frontend + 10 Backend + 10 Behavioral questions

## Folder Structure

```bash
.
├── backend
│   └── src
│       ├── config
│       ├── controllers
│       ├── data
│       ├── middleware
│       ├── models
│       ├── routes
│       ├── seed
│       ├── services
│       └── utils
├── frontend
│   ├── app
│   ├── components
│   └── lib
└── .env.example
```

## API Routes
- `POST /auth/register`
- `POST /auth/login`
- `GET /questions`
- `POST /interview/start`
- `POST /interview/answer`
- `GET /interview/report/:id`

## Local Setup

### 1) Install dependencies
```bash
npm install
```

### 2) Configure environment
```bash
cp .env.example .env
```
Update `.env` values as needed.

### 3) Start MongoDB locally
Make sure MongoDB is running on your configured URI.

### 4) Seed database questions
```bash
npm run seed
```

### 5) Run both frontend + backend
```bash
npm run dev
```

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`

## Notes
- This is an MVP using deterministic scoring rules.
- You can expand with AI feedback, timers, voice answers, and admin question management.
