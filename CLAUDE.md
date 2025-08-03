# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a clean and simple todo application built with TanStack Start (React-based full-stack framework) featuring:
- **Todo Management**: Full CRUD todo list with SQLite database persistence using Drizzle ORM and React Query
- **Go-Inspired Architecture**: Clean, maintainable code structure following Go's philosophy of simplicity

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

### Project Structure (Go-Inspired Architecture)
```
src/
├── core/              # Domain types and constants (like Go main package)
│   ├── todo.ts        # Todo domain types, constants, and errors
│   └── counter.ts     # Counter domain types, constants, and errors
├── store/             # Data persistence layer (like Go database packages)
│   ├── todo_store.ts  # Todo database operations with explicit error handling
│   └── counter_store.ts # Counter file operations with explicit error handling  
├── server/            # Server functions (like Go HTTP handlers)
│   ├── todo_handlers.ts   # Todo HTTP handlers with validation
│   └── counter_handlers.ts # Counter HTTP handlers with validation
├── client/            # Client-side operations (like Go client packages)
│   ├── todo_client.ts # Todo React Query hooks and API calls
│   └── counter_client.ts # Counter React Query hooks and API calls
├── shared/            # Shared utilities (like Go internal package)
│   └── validation.ts  # Input validation functions
├── db/                # Database layer
│   ├── index.ts       # Database connection and setup
│   └── schema.ts      # Drizzle schema definitions (todos table)
├── routes/            # UI components and route definitions
│   ├── __root.tsx     # Root layout component with QueryClient
│   ├── index.tsx      # Counter page with navigation
│   └── dashboard.tsx  # Todo dashboard page
├── router.tsx         # Router configuration
└── routeTree.gen.ts   # Auto-generated route tree
```

### Go-Inspired Layered Architecture
1. **Core Domain Layer** (`src/core/`): Domain types, constants, and error definitions
2. **Store Layer** (`src/store/`): Data persistence with explicit error handling (Go-style result tuples)
3. **Server Layer** (`src/server/`): HTTP handlers with validation and explicit error propagation
4. **Client Layer** (`src/client/`): React Query hooks for API calls and optimistic updates
5. **Shared Layer** (`src/shared/`): Validation functions and utilities
6. **UI Layer** (`src/routes/`): React components using client layer hooks
7. **Database Layer** (`src/db/`): Database connection and schema definitions

### Data Persistence
- **Counter**: File-based persistence using `count.txt`
- **Todos**: SQLite database with Drizzle ORM (`sqlite.db`)

### Go-Inspired Design Patterns
Following Go's philosophy of simplicity, readability, and explicit error handling:

**Domain-Driven Organization**: Each domain (todo, counter) has its complete stack:
- `core/todo.ts` - Domain types, constants, and error definitions  
- `store/todo_store.ts` - Data persistence with Go-style error tuples
- `server/todo_handlers.ts` - HTTP handlers with explicit validation
- `client/todo_client.ts` - React Query hooks for API calls

**Explicit Error Handling**: Go-style result tuples `[data | null, error | null]`:
- Store layer returns explicit success/error results
- Server handlers validate inputs and propagate errors clearly
- No hidden exceptions or magic error handling

**Single Responsibility**: Each file has one clear purpose:
- `todo_store.ts` - Only database operations
- `todo_handlers.ts` - Only server function definitions  
- `todo_client.ts` - Only client-side API calls
- `validation.ts` - Only input validation logic

**Composition over Abstraction**: Build complex features from simple, testable functions rather than layers of abstraction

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

## Development Patterns (Go-Inspired)

### Adding New Features - The Go Way
Following the pattern: **core → store → server → client → routes**

1. **Core domain**: Define types and constants in `src/core/[domain].ts`
2. **Store layer**: Create data operations in `src/store/[domain]_store.ts` with explicit error handling
3. **Server handlers**: Create HTTP handlers in `src/server/[domain]_handlers.ts` with validation
4. **Client layer**: Create React Query hooks in `src/client/[domain]_client.ts`
5. **UI layer**: Use client hooks in `src/routes/` components
6. **Validation**: Add validation functions to `src/shared/validation.ts` if needed

**Example**: Adding a new "projects" feature:
- `src/core/project.ts` - Project types and constants
- `src/store/project_store.ts` - Database operations with error tuples
- `src/server/project_handlers.ts` - HTTP handlers with validation
- `src/client/project_client.ts` - React Query hooks
- `src/routes/projects.tsx` - UI component using project client hooks

### Go-Inspired Code Organization Principles
- **Flat structure**: Avoid deep nesting, each layer is clearly separated  
- **Domain-driven**: Complete stack per domain (core → store → server → client)
- **Explicit dependencies**: Direct imports show exact dependencies, no barrel exports
- **Single responsibility**: Each file does exactly one thing
- **Composition**: Build complex features from simple, testable functions
- **Explicit error handling**: Go-style result tuples `[data | null, error | null]`
- **No magic**: Zero abstractions, maximum clarity and predictability
- **Self-documenting**: File names and structure tell the complete story

### Data Operations - Go Style
- **Store layer**: Direct database operations with explicit error handling
- **Result tuples**: All store operations return `[data | null, error | null]`
- **Server handlers**: Thin wrappers around store methods with validation
- **No service classes**: Use simple functions instead of complex abstractions
- **Explicit validation**: Input validation happens at server boundaries

### Client Layer - React Query Integration
- **Simple hooks**: Direct API calls without complex abstractions
- **Optimistic updates**: Immediate UI feedback with rollback on error
- **Centralized query keys**: Consistent cache management
- **Error handling**: Clear error propagation from server to UI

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