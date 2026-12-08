# Paylenz

Paylenz is a modern financial clarity dashboard for understanding spending, income, cash flow, accounts, recurring costs, and statement uploads.

## Features

- Landing page with responsive navigation and Paylenz Z slash branding
- Financial overview dashboard
- Income and expense summaries
- Recent transactions
- Spending category breakdown
- Accounts, budgets, and insights views
- Statement upload modal
- Responsive mobile navigation
- Docker and Docker Compose support

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React
- Docker

## Getting Started

### Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

### Docker

Build and start the application with Docker Compose:

```bash
docker compose up --build
```

The app will be available at [http://localhost:3000](http://localhost:3000).

Stop the container:

```bash
docker compose down
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Start the production server |
| `npm run lint` | Run ESLint |

## Routes

- `/` — Paylenz landing page
- `/login` — Login page
- `/signup` — Account creation page
- `/dashboard` — Financial dashboard

## Docker Configuration

The application uses a multi-stage Docker build and Next.js standalone output:

- `Dockerfile` creates a small production image
- `docker-compose.yml` exposes the app on port `3000`
- `.dockerignore` excludes local and build-only files

## Repository

https://github.com/ezekielklaudverse-sys/Paylenz

## Documentation

- [Application Architecture and Function Reference](docs/ARCHITECTURE.md)
- [Docker Compose Guide](docker-compose.yml)
