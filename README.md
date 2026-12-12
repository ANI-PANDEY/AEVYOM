# AEVYOM Technologies — Enterprise Web Platform

A strictly separated monorepo containing the **AEVYOM Technologies** (`AEVYOM®`) enterprise website (`/frontend`) and REST API server (`/backend`).

## Architecture

```text
AMEZEX/
├── frontend/          # React 19 + TypeScript + Tailwind CSS + Framer Motion (Port 3000)
└── backend/           # Node.js + Express + TypeScript + SQLite (Port 5000)
```

## Prerequisites

- **Node.js** `>= 22.0.0` (uses built-in `node:sqlite` for zero-config relational persistence)
- **npm** `>= 10.0.0`

## Quick Start

### 1. Start the Backend API (`http://localhost:5000`)

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

The backend automatically initializes `aevyom.db`, creates tables (`insights`, `case_studies`, `inquiries`, `consultations`, `newsletter_subscribers`), and seeds all initial Insights and Case Studies on first boot.

### 2. Start the Frontend App (`http://localhost:3000`)

Open a second terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## API Endpoints (`/backend`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Server & database health check |
| `GET` | `/api/insights` | List all engineering insights |
| `GET` | `/api/insights/:slug` | Fetch full insight article by slug |
| `GET` | `/api/case-studies/:slug` | Fetch full case study with metrics & architecture |
| `GET` | `/api/search?q=...` | Unified search across services, products, industries & insights |
| `POST` | `/api/inquiries` | Submit "Get in Touch" / "Let's Talk" project inquiry |
| `POST` | `/api/consultations` | Book a consultation call with preferred date & slot |
| `POST` | `/api/newsletter` | Subscribe to newsletter (handles duplicate emails gracefully) |
