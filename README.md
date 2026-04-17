# Bumpa Loyalty Frontend

Frontend SPA for the Bumpa Loyalty Program built with React 19, Vite, and Tailwind CSS 4. Features a customer loyalty dashboard with achievement tracking, badge progression, cashback summary, and unlock animations, plus an admin panel with paginated user management.


## Prerequisites

- Docker (recommended) — visit `https://docs.docker.com/desktop/` to install
- Or Node.js >= 20.x — visit `https://nodejs.org/en/download` to install


## Project Setup (Docker — Recommended)

The frontend runs as part of the unified Docker setup from the backend repo. Both repos must be cloned as sibling directories:

```
parent-folder/
  bumpa-backend/
  bumpa-frontend/
```

Clone both repos

```sh
git clone git@github.com:GeneraalAladeen/bumpa-backend.git
git clone git@github.com:GeneraalAladeen/bumpa-frontend.git
```

Switch to the frontend folder

```sh
cd bumpa-frontend
```

Copy the env file

```sh
cp .env.example .env
```

Follow the backend setup instructions in the [bumpa-backend README](https://github.com/GeneraalAladeen/bumpa-backend#readme) to configure `.env`, install dependencies, and run migrations. Then from the `bumpa-backend` folder:

```sh
docker compose up -d
```

This starts the frontend alongside all backend services. The app will be available at `http://localhost:5173` with hot-reload enabled — file changes on your host machine are reflected in the browser automatically.


## Project Setup (Local)

If you prefer to run the frontend without Docker:

Clone the repository

```sh
git clone git@github.com:GeneraalAladeen/bumpa-frontend.git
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

Start the application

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

You can also register a new user via the `/register` page if you want to test the full loyalty journey from the beginning with zero purchases. Once on the dashboard, use the **Simulate Purchase** button to create mock purchases — each click sends a purchase to the backend, which triggers the event-driven loyalty system to check for new achievement and badge unlocks. When a purchase crosses an achievement threshold, a celebration popup appears on screen.


## Features

### Customer Dashboard (`/dashboard`)
- Achievement grid showing locked/unlocked achievements
- Current badge display with visual indicators
- Progress bars for next achievement and next badge
- Cashback summary (current rate + total earned)
- Recent cashback transaction history
- Simulate Purchase button to trigger loyalty events (polls for queue-processed achievement unlocks)
- Celebration popup when achievements are unlocked (dismissed manually by the user)

### Admin Panel (`/admin/dashboard`)
- Paginated user table with server-side search
- Sortable columns (name, email, purchases, achievements)
- User detail modal with full achievement and badge breakdown


## Design Choices

### Polling for Achievement Unlocks
After a purchase, the backend processes achievement and badge unlocks asynchronously via queued listeners. Since the frontend doesn't know exactly when the queue finishes, the dashboard polls the achievements API every 2 seconds (up to 20 seconds) after a purchase that crosses an achievement threshold. Non-threshold purchases skip polling and just do a single refetch. A better approach would be **WebSockets or webhooks** — the backend could broadcast an event (e.g. via Laravel Echo + Pusher) when an achievement is unlocked, and the frontend would listen for it in real time. This wasn't implemented in this project to keep the scope focused, but it would eliminate the polling delay and reduce unnecessary API calls.

### Cashback Display
Cashback amounts and percentages are pulled directly from the backend's loyalty progress endpoint. The cashback rate is determined by the user's highest unlocked achievement — the backend's `MockPaystackGateway` simulates an 80% success rate for disbursements, so some transactions will show as "failed" in the transaction history. This is intentional to demonstrate how the system handles partial failures from a payment provider.

### Admin Pagination
The admin user table uses simple Previous/Next pagination rather than numbered pages. This aligns with the backend's `simplePaginate` which avoids an expensive `COUNT(*)` query. The tradeoff is that users can't jump to a specific page or see the total count, but for an admin panel this is usually acceptable and the performance benefit is worth it at scale.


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
