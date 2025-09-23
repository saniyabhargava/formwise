# Formwise

Create simple forms, share a public link, collect responses, and view basic analytics.  
A minimal full-stack project built with **Node/Express/MongoDB** and a **React/Vite** frontend.

Why I created this: a compact, practical showcase of full-stack fundamentals—auth, CRUD, a public endpoint, and lightweight analytics.

---

## Features

- Email/password auth with JWT
- Create a form (title + description; sensible default fields)
- Toggle a public share link
- Public endpoints to read the form and submit responses
- Analytics: total responses, last 7 days trend, and per-field counts
- Responsive dark UI

---

## Tech

- **Backend**: Node.js, Express, Mongoose (MongoDB)
- **Frontend**: React, Vite, React Router
- **Auth**: JWT (Bearer token)
- **Styling**: custom CSS

---

## Quick start

### Backend

```bash
cd backend
cp .env.example .env   # or create it using the template below
npm install
npm run dev
.env (backend)
```
```bash
PORT=5000
MONGO_URI=mongodb+srv://USER:PASS@cluster.mongodb.net/formwise?retryWrites=true&w=majority
JWT_SECRET=change-me
```
```bash
You should see:
[db] connected
[server] running on http://localhost:5000

```

### Frontend

```bash
cd frontend
cp .env.example .env   # or create it using the template below
npm install
npm run dev
.env (frontend)
```
```bash
You should see:
VITE_API_BASE=http://localhost:5000/api/v1
Open http://localhost:5173.
```

### Typical flow

Register (once) → Login (stores JWT in localStorage).

Open Dashboard → set title/description → Save Form.

Click Enable Share → copy the public link.

Visit the public link and submit a response.

Open View Analytics to see totals and a 7-day trend.

---

## API (quick reference)
Base: http://localhost:5000/api/v1

---

## Auth

POST /auth/register — { name, email, password }

POST /auth/login — { email, password } → { token }

Forms (require Authorization: Bearer <token>)

POST /forms — { title, description, fields? } → { form }

GET /forms/:id → { form } (owner only)

POST /forms/:id/share — { enable: true|false } → { isPublic, shareId }

GET /forms/:id/analytics → { total, last7Days, perField }

Public

GET /forms/s/:shareId → { form }

POST /forms/s/:shareId/responses — { answers: [{ key, value }] } → { responseId }

---

## Environment examples
backend/.env.example

```bash
PORT=5000
MONGO_URI=mongodb+srv://USER:PASS@cluster.mongodb.net/formwise?retryWrites=true&w=majority
JWT_SECRET=change-me
```
frontend/.env.example
```bash
VITE_API_BASE=http://localhost:5000/api/v1
```
Do not commit real .env files. Include these *.example files in the repo.

---

## Screenshots
Add your images or GIFs to docs/ and reference them here.

Dashboard
![Dashboard](docs/dashboard.png)

Public Form
![Public Form](docs/public.png)

Analytics
![Analytics](docs/analytics.png)

---

## Troubleshooting
Mongo “bad auth / authentication failed”
Double-check MONGO_URI credentials and IP allow-list in Atlas. Ensure the user has read/write permissions and the database name in the URI exists.

401 Unauthorized in frontend calls
Make sure you’re logged in and a valid JWT exists in localStorage. The frontend sends Authorization: Bearer <token> from VITE_API_BASE.

CORS on local
Backend should allow http://localhost:5173. If needed, update CORS origins in the backend app.

---

## Scripts
Backend

```bash
npm run dev – nodemon dev server

npm start – production run
```
Frontend

```bash

npm run dev – Vite dev server

npm run build – production build

npm run preview – preview built app
```
---

## Roadmap
Visual form builder (add/remove/customize fields)

CSV export

More chart types and filters

Collaborator invites

Hosted demo (Render/Netlify)

---

## License
MIT





