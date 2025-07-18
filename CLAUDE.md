# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a simple counter application built with TanStack Start (React-based full-stack framework) that demonstrates server-side state persistence. The counter value is stored in a local `count.txt` file and persisted across sessions.

## Development Commands

- `pnpm install` - Install dependencies
- `pnpm dev` - Start development server on port 3000
- `pnpm build` - Build for production (includes TypeScript compilation)
- `pnpm start` - Start production server

## Architecture

### Core Stack
- **TanStack Start**: Full-stack React framework with file-based routing
- **TanStack Router**: Type-safe routing with automatic route tree generation
- **Vite**: Build tool and development server
- **TypeScript**: Type checking and development experience

### Key Files
- `src/router.tsx`: Router configuration with TanStack Router
- `src/routes/__root.tsx`: Root layout component with HTML document structure
- `src/routes/index.tsx`: Main counter page with server functions
- `src/routeTree.gen.ts`: Auto-generated route tree (do not edit manually)
- `vite.config.ts`: Vite configuration with TanStack Start plugin

### Server Functions Pattern
The app uses TanStack Start's server functions for backend logic:
- `getCount`: Server function to read counter from file
- `updateCount`: Server function to increment counter and persist to file

### State Management
- Counter state is persisted to `count.txt` file using Node.js fs module
- Server functions handle file I/O operations
- Client-side state is managed through TanStack Router's loader/invalidation pattern

## TypeScript Configuration

The project uses path mapping with `~/*` pointing to `./src/*` for clean imports. All TypeScript files are included with strict mode enabled.

## Build Output

- Development builds go to `.tanstack/` directory
- Production builds go to `.output/` directory
- Client assets are generated with content hashes for caching