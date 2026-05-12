# OBS Overlay App

A full-stack application for creating and managing custom overlays for OBS (Open Broadcaster Software), with built-in support for Twitch streamers.

## Overview

OBS Overlay App is a web-based tool that simplifies the process of designing, customizing, and deploying overlays for streaming. Whether you're looking to add alerts, chat boxes, timers, or custom graphics to your stream, this application provides an intuitive interface to create professional-looking overlays without requiring advanced design skills.

## Features

TBA

## Project Structure

This is a monorepo managed with pnpm workspaces, containing:

```
apps/
├── backend/          # NestJS API server
└── frontend/         # Next.js web application

packages/
├── shared/           # Shared utilities and helpers
└── types/            # Shared TypeScript type definitions
```

### Backend

- Framework: NestJS
- Database: PostgreSQL (via Prisma ORM)
- Testing: Jest

### Frontend

- Framework: Next.js
- Styling: Tailwind CSS

### Packages

Shared code used across the monorepo:

- `@myapp/types` - Centralized TypeScript type definitions
- `@myapp/shared` - Common utilities and helpers

## Getting Started

### Prerequisites

- Node.js 26
- pnpm 11.1.1

### Installation

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build
```

### Development

```bash
# Start the development server
pnpm dev
```

This will start both the frontend and backend in development mode with hot reloading.

### Running Tests

```bash
pnpm test
```

## Docker

The application can be deployed using Docker and Docker Compose for a containerized setup.

### Building Docker Images

```bash
# Build both frontend and backend images
docker-compose build
```

### Running with Docker Compose

```bash
# Start all services
docker-compose up

# Run in detached mode
docker-compose up -d

# Stop services
docker-compose down
```

The frontend will be available at `http://localhost:3000` and the backend API at `http://localhost:3001`.

## API Documentation

The backend API runs on `http://localhost:3001` by default. API documentation and endpoints are available at `/api` when the server is running.

## License

See LICENSE file for details.
