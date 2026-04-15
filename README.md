# Bumpa Loyalty Frontend

Frontend SPA for the Bumpa Loyalty Program built with React 19, Vite, and Tailwind CSS 4. Features a customer loyalty dashboard with achievement tracking, badge progression, cashback summary, and unlock animations, plus an admin panel with paginated user management.


## Prerequisites

Make sure Node.js is installed on your system (Node >= 20.x). To install Node visit `https://nodejs.org/en/download`.


## Project Setup

Clone the repository

```sh
git clone <repository-url>
```

Switch to repo folder

```sh
cd bumpa-frontend
```

Install dependencies

```sh
npm install
```

Setup env

```sh
cp .env.example .env
```

Set `VITE_BACKEND_BASE_URL` to the backend URL. The backend should be running on the same machine.

```sh
VITE_BACKEND_BASE_URL=http://localhost:8002
```


## Start Application

```sh
npm run dev
```

The app will be available at `http://localhost:5173`.

Make sure the backend (`bumpa-backend`) is running and accessible at the URL configured in `.env`.


## User Credentials

Users are seeded in the backend. Use any of these to log in:

**Regular Users:**
```
john@example.com
jane@example.com
```

**Admin User:**
```
admin@bumpa.com
```

The password for all accounts is:
```
password
```

Admin users are redirected to `/admin/dashboard` on login. Regular users go to `/dashboard`.


## Features

### Customer Dashboard (`/dashboard`)
- Achievement grid showing locked/unlocked achievements
- Current badge display with visual indicators
- Progress bars for next achievement and next badge
- Cashback summary (current rate + total earned)
- Recent cashback transaction history
- Simulate Purchase button to trigger loyalty events
- Confetti animation when achievements are unlocked

### Admin Panel (`/admin/dashboard`)
- Paginated user table with server-side search
- Sortable columns (name, email, purchases, achievements)
- User detail modal with full achievement and badge breakdown


## Testing

Run component tests (Vitest):

```sh
npm test
```

Run E2E tests (Playwright — requires backend running):

```sh
npx playwright test
```

Install Playwright browsers if not already installed:

```sh
npx playwright install chromium
```


## Tech Stack

- React 19 + Vite
- Tailwind CSS 4
- TanStack Query (server state)
- React Router 7
- Axios (HTTP client with auth interceptor)
- Vitest + React Testing Library (unit/component tests)
- Playwright (E2E tests)
