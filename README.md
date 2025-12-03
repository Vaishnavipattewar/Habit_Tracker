# Digital Habit Tracker (Full Stack)

A full-stack digital habit tracker with advanced gamification features.

- Backend: Node.js + Express + MongoDB (Mongoose)
- Frontend: React + Vite + Tailwind CSS + Framer Motion
- Auth: JWT (login / signup)
- Charts: Recharts (streaks, points, completion frequency)

## Features

- User signup / login with JWT and token stored in localStorage
- Habit CRUD (create, update, delete, list)
- Habit completion for today, with automatic streak and points updates
- Points system and user levels (every 100 points = +1 level)
- Badges for streak and points milestones
- Dashboard showing habits, streaks, total points, level, badges
- Charts:
  - Line chart: points earned over time
  - Bar chart: total points per habit
  - Pie chart: completion frequency per habit
- Dark mode toggle
- Simple "daily reminder" banner for incomplete habits

## Getting started

### 1. Install dependencies

From the project root:

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env` and edit as needed:

```bash
cp .env.example .env
```

Set at least:

- `MONGO_URI` – e.g. `mongodb://127.0.0.1:27017/digital-habit-tracker`
- `JWT_SECRET` – any strong random string
- `PORT` – default `5000`

Make sure MongoDB is running locally or update `MONGO_URI` to point at your instance.

### 3. Run the app in development

In one command (recommended):

```bash
npm run dev
```

This uses `concurrently` to run:

- Backend API on `http://localhost:5000`
- Frontend (Vite) on `http://localhost:5173`

### 4. Default endpoints

- `POST /api/auth/register` – register a new user
- `POST /api/auth/login` – login and receive JWT
- `GET /api/auth/me` – get current user (requires `Authorization: Bearer <token>` header)
- `GET /api/habits` – list habits
- `POST /api/habits` – create habit
- `PUT /api/habits/:id` – update habit
- `DELETE /api/habits/:id` – delete habit
- `POST /api/habits/:id/complete` – mark habit complete for today, update streak + points

### 5. Frontend behaviour

- After login / signup, the JWT is stored in `localStorage` under `token`.
- All API calls automatically attach `Authorization: Bearer <token>`.
- The dashboard shows:
  - Total points, level, active habits, longest streak
  - Badges earned
  - Habit list with complete/edit/delete actions
  - Animated pop-up on completion showing points gained and streak
  - Charts for points over time, points per habit, completion frequency
  - Dark mode toggle and simple daily reminder toggle.

### 6. Building for production

```bash
npm run build
```

This builds the frontend into `dist/`. You can serve it with any static file server and run the Express API separately.

---

You now have a copy-paste ready full-stack starter for your Digital Habit Tracker. Adjust styling, levels/badges logic, or add a real leaderboard as needed.
