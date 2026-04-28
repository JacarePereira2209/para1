# Jungle Arcade - Survivor Edition

## Overview

A browser-based arcade survival game where players shoot enemies (alligators) while collecting power-ups. Built as a full-stack TypeScript application with a React frontend using HTML5 Canvas for game rendering and an Express backend for leaderboard persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom jungle-themed color palette
- **Game Engine**: HTML5 Canvas with React refs for direct DOM manipulation
- **Build Tool**: Vite with custom plugins for Replit integration

### Game States
- **MENU**: Initial landing screen.
- **MAP**: Level selection screen showing the jungle map.
- **PLAYING**: Active gameplay state.
- **PAUSED**: Gameplay frozen with options to resume, restart, or quit.
- **GAMEOVER**: End-of-game score submission screen.

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **API Design**: Simple REST endpoints defined in `shared/routes.ts` with Zod validation
- **Build**: esbuild bundles server code to CommonJS for production

### Shared Code
The `shared/` directory contains code used by both client and server:
- `schema.ts`: Drizzle database schema definitions with Zod validation schemas
- `routes.ts`: API route definitions with input/output type validation

### Data Flow
1. Client fetches/submits scores via React Query hooks (`use-scores.ts`)
2. Express routes in `server/routes.ts` handle requests
3. `server/storage.ts` provides a database abstraction layer
4. Drizzle ORM executes queries against PostgreSQL

### Database Schema
Single table for leaderboard:
- `scores`: id (serial), name (text), score (integer)

Database seeds with 3 initial scores on first run.

## External Dependencies

### Database
- **PostgreSQL**: Required via `DATABASE_URL` environment variable
- **Drizzle Kit**: For schema migrations (`npm run db:push`)

### Third-Party Services
- **Google Fonts**: Bangers (display font) and DM Sans (body font)

### Key NPM Packages
- `drizzle-orm` / `drizzle-zod`: Database ORM with Zod schema generation
- `@tanstack/react-query`: Async state management
- `canvas-confetti`: Visual celebration effects
- `wouter`: Client-side routing
- `zod`: Runtime type validation
- Full shadcn/ui component library with Radix UI primitives