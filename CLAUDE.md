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
├── lib/               # Business logic layer (Go-inspired consolidation)
│   ├── config.ts      # Constants and configuration
│   ├── todo.ts        # Todo types, validation, and store operations
│   └── api.ts         # Server functions and client hooks
├── components/        # Pure UI components
│   ├── ErrorState.tsx
│   ├── LoadingState.tsx
│   ├── ProgressBar.tsx
│   ├── TodoForm.tsx
│   ├── TodoItem.tsx
│   └── TodoList.tsx
├── db/                # Database layer
│   ├── index.ts       # Database connection and setup
│   └── schema.ts      # Drizzle schema definitions (todos table)
├── routes/            # Route definitions with inlined logic
│   ├── __root.tsx     # Root layout component with QueryClient
│   └── index.tsx      # Todo app with inlined form/action logic
├── router.tsx         # Router configuration
└── routeTree.gen.ts   # Auto-generated route tree
```

### Go-Inspired Layered Architecture
1. **Business Logic Layer** (`src/lib/`): Domain types, validation, store operations, and API hooks
2. **Component Layer** (`src/components/`): Pure UI components with minimal logic
3. **Route Layer** (`src/routes/`): Route definitions with inlined business logic (no unnecessary hooks)
4. **Database Layer** (`src/db/`): Database connection and schema definitions

### Data Persistence
- **Counter**: File-based persistence using `count.txt`
- **Todos**: SQLite database with Drizzle ORM (`sqlite.db`)

### Go-Inspired Design Patterns
Following Go's philosophy of simplicity, readability, and explicit error handling:

**Domain-Driven Consolidation**: Each domain has consolidated business logic:
- `lib/todo.ts` - Domain types, validation, and store operations with Go-style error tuples
- `lib/api.ts` - Server functions and React Query hooks for API calls

**Explicit Error Handling**: Go-style result tuples `[data | null, error | null]`:
- Store layer returns explicit success/error results
- Server handlers validate inputs and propagate errors clearly
- No hidden exceptions or magic error handling

**Single Responsibility**: Each file has one clear purpose:
- `lib/todo.ts` - Complete todo domain logic (types, validation, store operations)
- `lib/api.ts` - Complete API layer (server functions and client hooks)
- `components/` - Pure UI components without business logic
- `routes/` - Route definitions with minimal inlined logic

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
Following the simplified pattern: **lib → components → routes**

1. **Business logic**: Create domain logic in `src/lib/[domain].ts` (types, validation, store operations)
2. **API layer**: Add server functions and client hooks to `src/lib/api.ts`
3. **UI components**: Create pure components in `src/components/` if needed
4. **Routes**: Use lib functions directly in route components with minimal abstraction

**Example**: Adding a new "projects" feature:
- `src/lib/project.ts` - Complete project domain logic (types, validation, store operations)
- `src/lib/api.ts` - Add project server functions and client hooks
- `src/components/ProjectForm.tsx` - Pure UI component if needed
- `src/routes/projects.tsx` - Route with inlined project logic using lib functions

### Go-Inspired Code Organization Principles
- **Flat structure**: 3 main directories (lib, components, routes) - easy to navigate
- **Domain consolidation**: Complete business logic per domain in single files
- **Explicit dependencies**: Direct imports show exact dependencies, no barrel exports
- **Single responsibility**: Each file does exactly one thing
- **Composition**: Build complex features from simple functions, not layers of abstraction
- **Explicit error handling**: Go-style result tuples `[data | null, error | null]`
- **No magic**: Minimal abstractions, maximum clarity and predictability
- **Self-documenting**: File names and structure tell the complete story

### Data Operations - Go Style
- **Consolidated operations**: All domain logic (types, validation, store) in single files
- **Result tuples**: All store operations return `[data | null, error | null]`
- **Server handlers**: Thin wrappers around store methods with validation
- **No service classes**: Use simple functions instead of complex abstractions
- **Explicit validation**: Input validation happens at boundaries

### Client Layer - React Query Integration
- **Co-located hooks**: Server functions and client hooks in same file (`lib/api.ts`)
- **Simple mutations**: Direct API calls without unnecessary hook abstractions
- **Optimistic updates**: Immediate UI feedback with rollback on error
- **Centralized query keys**: Consistent cache management in `lib/config.ts`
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