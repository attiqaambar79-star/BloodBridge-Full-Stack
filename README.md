# BloodBridge — Full Stack Blood Donor Finder

Beginner-friendly app: HTML, CSS, Vanilla JavaScript, Node.js, Express and MongoDB.

## Frontend pages
- `frontend/index.html` — home page
- `frontend/find.html` — search approved and available donors
- `frontend/register.html` — submit donor registration (login required)
- `frontend/signup.html` — create user account
- `frontend/login.html` — user/admin login
- `frontend/dashboard.html` — manage own donor listings
- `frontend/admin.html` — admin dashboard, donor moderation and statistics

## Backend folders
- `backend/models/` — MongoDB User and Donor models
- `backend/routes/` — authentication, donor and admin APIs
- `backend/middleware/` — JWT authentication and admin role checks
- `backend/scripts/create-admin.js` — secure first-admin setup
- `backend/server.js` — Express server and MongoDB connection

## Setup (Windows / VS Code)
1. Install Node.js 18+ and MongoDB Community Server, and start MongoDB (or use Atlas).
2. Open this `blood-donor-finder` folder in VS Code.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Set `MONGODB_URI` and replace `JWT_SECRET` with a long random secret.
6. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env` (password must be 8+ characters).
7. Run `npm run create-admin` once to create/promote the administrator.
8. Run `npm run dev`.
9. Open `http://localhost:5000`.

## Main API
- `POST /api/auth/register`, `POST /api/auth/login`
- `GET /api/donors?bloodGroup=O%2B&city=Dera%20Ismail%20Khan`
- `POST /api/donors` (login required; new listing starts pending)
- `GET /api/donors/mine`, `PATCH /api/donors/:id/availability`, `DELETE /api/donors/:id`
- `GET /api/admin/stats`, `GET /api/admin/donors?status=pending`
- `PATCH /api/admin/donors/:id/status`, `DELETE /api/admin/donors/:id`
- `GET /api/admin/users` (admin only)
- `GET /api/health`

## Important
New donor registrations require explicit consent and remain pending until an administrator approves them. Only approved, available donor listings appear in public search. Users can edit availability or delete their own listing. Admin routes require a JWT belonging to an admin account.

This is an educational community directory, not a verified emergency blood service. Confirm availability and medical suitability with a hospital or qualified healthcare professional. Before public deployment, add HTTPS, rate limiting, email/phone verification, audit logs, backups, privacy policy, retention controls and security testing. Never share `.env` or admin credentials.
