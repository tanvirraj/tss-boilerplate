# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a full-stack application built with TanStack Start (React-based full-stack framework) featuring:
- **Counter page**: Simple counter with file-based persistence (`count.txt`)
- **Dashboard page**: Todo list with SQLite database persistence using Drizzle ORM

## Development Commands

- `pnpm install` - Install dependencies
- `pnpm dev` - Start development server on port 3000
- `pnpm build` - Build for production (includes TypeScript compilation)
- `pnpm start` - Start production server

## Architecture

### Core Stack
- **TanStack Start**: Full-stack React framework with file-based routing
- **TanStack Router**: Type-safe routing with automatic route tree generation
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
│   └── schema.ts      # Drizzle schema definitions
├── lib/               # Business logic and services
│   ├── index.ts       # Barrel exports
│   ├── types.ts       # Shared TypeScript types
│   ├── schemas.ts     # Zod validation schemas
│   ├── todos.ts       # Todo server functions
│   └── services/      # Service layer
│       └── todoService.ts  # Todo business logic
├── routes/            # UI components and route definitions
│   ├── __root.tsx     # Root layout component
│   ├── index.tsx      # Counter page
│   └── dashboard.tsx  # Todo dashboard page
├── router.tsx         # Router configuration
└── routeTree.gen.ts   # Auto-generated route tree
```

### Layered Architecture
1. **UI Layer** (`src/routes/`): React components and route definitions
2. **Server Functions** (`src/lib/todos.ts`): TanStack Start server functions with Zod validation
3. **Validation Layer** (`src/lib/schemas.ts`): Zod schemas for input/output validation
4. **Service Layer** (`src/lib/services/`): Business logic and data operations
5. **Database Layer** (`src/db/`): Drizzle ORM schema and database connection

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

## Development Patterns

### Adding New Features
1. **Database changes**: Update `src/db/schema.ts` and run migrations
2. **Validation schemas**: Define Zod schemas in `src/lib/schemas.ts`
3. **Service layer**: Create business logic in `src/lib/services/`
4. **Server functions**: Create API endpoints in `src/lib/[domain].ts` with validation
5. **UI components**: Create route files in `src/routes/`
6. **Types**: Types are auto-generated from Zod schemas

### Code Organization Principles
- **Separation of concerns**: UI, server functions, validation, services, and database are clearly separated
- **Modular structure**: Related functionality is grouped together
- **Type safety**: All database operations and API calls are fully typed with Zod
- **Runtime validation**: Input and output validation with helpful error messages
- **Single source of truth**: Database schema drives both types and validation
- **Error handling**: Server functions include proper error handling and Zod validation
- **Clean imports**: Use barrel exports (`src/lib/index.ts`) for cleaner imports

### Database Operations
- Use `TodoService` class for reusable database operations
- Server functions should be thin wrappers around service methods with validation
- Database schema changes require updates to schema, validation schemas, and service layer
- All data is validated at API boundaries using Zod schemas

## TypeScript Configuration

The project uses path mapping with `~/*` pointing to `./src/*` for clean imports. All TypeScript files are included with strict mode enabled.

## Build Output

- Development builds go to `.tanstack/` directory
- Production builds go to `.output/` directory
- Client assets are generated with content hashes for caching
- Database file (`sqlite.db`) is created in project root