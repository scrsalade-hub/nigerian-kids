# Nigerian Kids - Thunder Bay Football Academy

A complete web application for Thunder Bay Football Academy, featuring a public-facing website with parent dashboard, and an admin management panel.

## Project Structure

```
nigerian kids/
├── frontend/           # Public website + Parent Dashboard
├── admin/              # Admin management panel
└── README.md           # This file
```

## Tech Stack

- **Frontend & Admin**: React 18, Vite, JSX, Tailwind CSS, React Router, Lucide Icons
- **Backend API**: Connects to your existing backend at `http://localhost:5000/api`

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Your backend server running on `http://localhost:5000`

### 1. Install Frontend

```bash
cd "nigerian kids/frontend"
npm install
npm run dev
```

The frontend will run at `http://localhost:5173`

### 2. Install Admin Panel

Open a new terminal:

```bash
cd "nigerian kids/admin"
npm install
npm run dev
```

The admin panel will run at `http://localhost:5174`

---

## Environment Variables

Both projects include `.env` files with:

```
VITE_API_URL=http://localhost:5000/api
```

Update this if your backend runs on a different URL.

---

## Building for Production

### Frontend

```bash
cd "nigerian kids/frontend"
npm run build
```

Output will be in `dist/` folder. Serve with any static file server.

### Admin

```bash
cd "nigerian kids/admin"
npm run build
```

Output will be in `dist/` folder.

---

## Features

### Frontend (Public + Parent Portal)

- **Public Website**: Home, Programs, About, Contact pages
- **Registration**: Multi-step enrollment form for new students
- **Parent Login**: Access the parent dashboard
- **Parent Dashboard**:
  - Overview & stats
  - Child profile management
  - Performance tracking
  - Training schedule
  - Messaging with coaches
  - Media gallery
  - Attendance records
  - Account settings

### Admin Panel

- **Admin Login**: Secure coach/management access
- **Dashboard**: Academy overview with key metrics
- **Players**: Full student roster with search and filters
- **Performance**: Skill tracking across all players
- **Attendance**: Daily attendance monitoring
- **Schedule**: Training and event management
- **Announcements**: Send notices to parents and staff
- **Media**: Upload and manage photos/videos

---

## Demo Credentials

- **Parent Login**: Any email/password (login bypasses to dashboard for demo)
- **Admin Login**: Any email/password (login bypasses to admin dashboard for demo)

---

## Important Notes

1. This is a **frontend-only** demo. All data is static/mock data for demonstration purposes.
2. To connect to your real backend, update the API calls in the components to use the `VITE_API_URL` environment variable.
3. The apps use `HashRouter` for compatibility with static hosting.

---

## Contact

For questions or support, contact the development team.
