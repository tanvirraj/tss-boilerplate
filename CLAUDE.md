# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a clean and simple todo application built with TanStack Start (React-based full-stack framework) featuring:
- **Counter page**: Simple counter with file-based persistence (`count.txt`)
- **Dashboard page**: Todo list with SQLite database persistence using Drizzle ORM and React Query

## Development Commands

- `pnpm install` - Install dependencies
- `pnpm dev` - Start development server on port 3000
- `pnpm build` - Build for production (includes TypeScript compilation)
- `pnpm start` - Start production server

## Architecture

### Core Stack
- **TanStack Start**: Full-stack React framework with file-based routing
- **TanStack Router**: Type-safe routing with automatic route tree generation
- **TanStack Query**: Server state management with caching, background updates, and optimistic updates
- **@tanstack/react-router-with-query**: Official integration between React Router and React Query
- **@tanstack/react-query-devtools**: Development tools for React Query
- **Drizzle ORM**: Type-safe database ORM with SQLite
- **better-sqlite3**: Fast SQLite database driver
- **Zod**: Runtime schema validation and type inference
- **drizzle-zod**: Integration between Drizzle and Zod for schema validation
- **Vite**: Build tool and development server
- **TypeScript**: Type checking and development experience

### Project Structure
```
src/
├── db/                 # Database layer
│   ├── index.ts       # Database connection and setup
│   └── schema.ts      # Drizzle schema definitions (todos table)
├── lib/               # Business logic and services
│   ├── index.ts       # Barrel exports
│   ├── types.ts       # Shared TypeScript types
│   ├── schemas.ts     # Zod validation schemas
│   ├── todos.ts       # Todo server functions
│   ├── hooks/         # React Query hooks
│   │   ├── useQueries.ts      # Todo queries and mutations
│   │   ├── useFormValidation.ts # Form validation hooks
│   │   └── useSelection.ts    # Selection state hooks
│   └── services/      # Service layer
│       └── todoService.ts  # Todo business logic
├── routes/            # UI components and route definitions
│   ├── __root.tsx     # Root layout component with QueryClient
│   ├── index.tsx      # Counter page with navigation
│   └── dashboard.tsx  # Todo dashboard page
├── router.tsx         # Router configuration
└── routeTree.gen.ts   # Auto-generated route tree
```

### Layered Architecture
1. **UI Layer** (`src/routes/`): React components using React Query hooks
2. **React Query Layer** (`src/lib/hooks/`): Custom hooks for server state management
3. **Server Functions** (`src/lib/todos.ts`): TanStack Start server functions with Zod validation
4. **Validation Layer** (`src/lib/schemas.ts`): Zod schemas for input/output validation
5. **Service Layer** (`src/lib/services/`): Business logic and data operations
6. **Database Layer** (`src/db/`): Drizzle ORM schema and database connection

### Data Persistence
- **Counter**: File-based persistence using `count.txt`
- **Todos**: SQLite database with Drizzle ORM (`sqlite.db`)

### Server Functions Pattern
Server functions are organized by domain with comprehensive validation:
- Counter functions: Inline in `src/routes/index.tsx`
- Todo functions: Modular in `src/lib/todos.ts` with Zod validation
- **Input validation**: Zod schemas validate and transform incoming data
- **Output validation**: Ensures response data matches expected schema
- **Error handling**: Proper Zod error messages and validation feedback
- Service layer provides reusable business logic

### React Query Integration
- **Official TanStack pattern**: Uses `routerWithQueryClient` and `createRootRouteWithContext`
- **Centralized QueryClient**: Created in router.tsx with optimized configuration
- **Context integration**: QueryClient passed through router context
- **DevTools**: Both React Query DevTools and TanStack Router DevTools included
- **Custom hooks**: All server state managed through React Query hooks
- **Optimistic updates**: Immediate UI feedback with rollback on error
- **Caching**: Smart caching with 2-minute stale time
- **Error handling**: Comprehensive error handling in mutations
- **Loading states**: Built-in loading states for all operations

## Development Patterns

### Adding New Features
1. **Database changes**: Update `src/db/schema.ts` and run migrations
2. **Validation schemas**: Define Zod schemas in `src/lib/schemas.ts`
3. **Service layer**: Create business logic in `src/lib/services/`
4. **Server functions**: Create API endpoints in `src/lib/[domain].ts` with validation
5. **React Query hooks**: Create custom hooks in `src/lib/hooks/useQueries.ts`
6. **UI components**: Create route files in `src/routes/` using the custom hooks
7. **Types**: Types are auto-generated from Zod schemas

### Code Organization Principles
- **Separation of concerns**: UI, React Query hooks, server functions, validation, services, and database are clearly separated
- **Modular structure**: Related functionality is grouped together
- **Type safety**: All database operations and API calls are fully typed with Zod
- **Runtime validation**: Input and output validation with helpful error messages
- **Single source of truth**: Database schema drives both types and validation
- **Error handling**: Server functions include proper error handling and Zod validation
- **Clean imports**: Use barrel exports (`src/lib/index.ts`) for cleaner imports
- **React Query best practices**: Optimistic updates, proper error handling, and caching

### Database Operations
- Use `TodoService` class for reusable database operations
- Server functions should be thin wrappers around service methods with validation
- Database schema changes require updates to schema, validation schemas, and service layer
- All data is validated at API boundaries using Zod schemas

### React Query Usage
- **Query keys**: Centralized in `queryKeys` object for consistency
- **Mutations**: Include optimistic updates and proper error handling
- **Caching**: Use appropriate stale times and cache invalidation
- **Loading states**: Leverage React Query's built-in loading states

## Database Schema

### Tables
- `todos`: Simple todo items with id, text, completed status, and created timestamp
- No complex relationships - kept simple for maintainability

### Validation Rules
- Todo text: 1-500 characters, trimmed
- Todo ID: Must be valid number string
- All inputs validated with Zod schemas

## TypeScript Configuration

The project uses path mapping with `~/*` pointing to `./src/*` for clean imports. All TypeScript files are included with strict mode enabled.

## Build Output

- Development builds go to `.tanstack/` directory
- Production builds go to `.output/` directory
- Client assets are generated with content hashes for caching
- Database file (`sqlite.db`) is created in project root

## Key Features

### Todo Management
- **Create**: Add new todos with text validation
- **Read**: Fetch all todos with caching
- **Update**: Toggle completion status with optimistic updates
- **Delete**: Remove todos with immediate UI feedback

### Technical Features
- **Type Safety**: End-to-end TypeScript with Zod validation
- **Real-time Updates**: React Query with optimistic updates
- **Error Handling**: Comprehensive error handling and user feedback
- **Performance**: Optimized with caching and background updates
- **Responsive Design**: Works on desktop and mobile