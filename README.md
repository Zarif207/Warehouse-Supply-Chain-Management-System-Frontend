# StockFlow

StockFlow is a Warehouse & Supply Chain Management System built as a team project. It will help teams track inventory across warehouses, manage suppliers and purchase orders, and follow stock as it moves through the supply chain. This repository is the starting skeleton: a TypeScript monorepo with a Next.js frontend and an Express API, ready for features to be added.

## Tech stack

- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS, ESLint
- **Backend:** Node.js, Express, TypeScript, Zod (env validation), dotenv, CORS
- **Tooling:** npm workspaces, concurrently, Prettier, tsx
- **Runtime:** Node.js 20+

## Folder structure

```
.
├─ frontend/                 # Next.js app (port 3000)
│  └─ src/
│     ├─ app/                # App Router pages and layout
│     └─ lib/api.ts          # fetch helper using NEXT_PUBLIC_API_URL
├─ backend/                  # Express API (port 5000)
│  └─ src/
│     ├─ index.ts            # starts the server
│     ├─ app.ts              # creates the Express app
│     ├─ config/env.ts       # loads and validates env vars
│     ├─ routes/health.ts    # GET /api/health
│     └─ middlewares/errorHandler.ts
├─ package.json              # root scripts + npm workspaces
├─ .editorconfig
├─ .prettierrc
└─ .nvmrc                    # Node 20
```

## Getting started

```bash
# 1. Clone
git clone https://github.com/Zarif207/Warehouse-Supply-Chain-Management-System.git
cd Warehouse-Supply-Chain-Management-System

# 2. Install all dependencies (root + frontend + backend)
nvm use        # optional, uses Node 20 from .nvmrc
npm install

# 3. Create env files from the examples
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local

# 4. Run frontend and backend together
npm run dev
```

| App      | URL                              |
| -------- | -------------------------------- |
| Frontend | http://localhost:3000            |
| Backend  | http://localhost:5000            |
| Health   | http://localhost:5000/api/health |

> **macOS note:** AirPlay Receiver listens on port 5000 by default, so the backend will fail with
> `EADDRINUSE`. Turn it off in **System Settings → General → AirDrop & Handoff → AirPlay Receiver**,
> or set a different `PORT` in `backend/.env` and update `NEXT_PUBLIC_API_URL` in
> `frontend/.env.local` to match.

## Scripts (run from the root)

| Command                | What it does                        |
| ---------------------- | ----------------------------------- |
| `npm run dev`          | Runs frontend and backend together  |
| `npm run dev:frontend` | Runs only the frontend              |
| `npm run dev:backend`  | Runs only the backend               |
| `npm run build`        | Builds the backend and the frontend |
| `npm run lint`         | Lints the frontend with ESLint      |
| `npm run format`       | Formats the code with Prettier      |

## Team workflow

1. Pull the latest `main`: `git checkout main && git pull`.
2. Create one branch per task, named `feature/<name>` (for example `feature/inventory-list`).
3. Commit your work and push the branch: `git push -u origin feature/<name>`.
4. Open a pull request into `main` and ask a teammate to review it.
5. Never push directly to `main`; all changes go through pull requests.
6. Never commit `.env` files. Add new variables to the matching `.env.example` instead.
