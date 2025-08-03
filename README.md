# TanStack Start Todo App

A production-ready todo application built with Go-inspired architecture principles using TanStack Start and SQLite persistence.

## Features

- **Todo Management**: Full CRUD todo list with SQLite database
- **Go-Inspired Architecture**: Clean, maintainable code structure following Go's philosophy
- **Type Safety**: End-to-end TypeScript with runtime validation
- **Optimistic Updates**: Immediate UI feedback with error handling
- **Component-Based UI**: Modular, reusable React components

## Development

From your terminal:

```sh
pnpm install
pnpm dev
```

This starts your app in development mode, rebuilding assets on file changes.

## Build

```sh
pnpm build
```

Builds the app for production to the `.output` folder.

---

## 🧭 New Developer Guide: Navigating the Codebase

Welcome! This codebase follows Go's philosophy of simplicity, readability, and explicit error handling. Here's how to get productive on day one.

### 🏗️ Architecture Overview

This project uses a **Go-inspired layered architecture** where each domain (todo, counter) has its complete stack:

```
Domain Flow: core → store → server → client → routes
```

### 📁 Directory Structure

```
src/
├── core/              # 🎯 START HERE - Domain types & constants
│   └── todo.ts        # Todo types, constants, error definitions
├── store/             # 💾 Data persistence with explicit error handling
│   └── todo_store.ts  # Database operations returning [data|null, error|null]
├── server/            # 🔌 HTTP handlers with validation
│   └── todo_handlers.ts # Todo API endpoints with input validation
├── client/            # 🌐 React Query hooks for API calls
│   └── todo_client.ts # Todo React Query hooks with optimistic updates
├── shared/            # 🛠️ Validation utilities
│   └── validation.ts  # Input validation functions
├── ui/                # 🎨 UI components and hooks
│   ├── components/    # Reusable UI components
│   │   ├── ErrorState.tsx    # Error display component
│   │   ├── LoadingState.tsx  # Loading display component
│   │   ├── ProgressBar.tsx   # Progress visualization
│   │   ├── TodoForm.tsx      # Todo input form
│   │   ├── TodoItem.tsx      # Individual todo item
│   │   └── TodoList.tsx      # Todo list container
│   └── hooks/         # Custom UI hooks
│       ├── useTodoActions.ts # Todo CRUD operations
│       └── useTodoForm.ts    # Form state management
├── db/                # 🗄️ Database layer
│   ├── index.ts       # Database connection
│   └── schema.ts      # Drizzle schema definitions
└── routes/            # 📄 Route components
    └── index.tsx      # Todo app home page
```

### 🎯 How to Navigate

**For any feature, follow this path:**

1. **`core/todo.ts`** - Understand the todo data types and business rules
2. **`store/todo_store.ts`** - See how todos are persisted in SQLite
3. **`server/todo_handlers.ts`** - Check the todo API endpoints
4. **`client/todo_client.ts`** - Look at the React Query hooks
5. **`ui/components/`** - See the reusable UI components
6. **`routes/index.tsx`** - See how it all comes together

### 🔍 Understanding Features

**Example: Understanding Todos**

1. **Start with `core/todo.ts`**:
   ```typescript
   export type Todo = {
     id: string
     text: string
     completed: boolean
     createdAt: string
   }
   ```

2. **Check `store/todo_store.ts`**:
   ```typescript
   async getAll(): Promise<TodoResult<Todo[]>> {
     // Returns [todos, null] on success or [null, error] on failure
   }
   ```

3. **Look at `server/todo_handlers.ts`**:
   ```typescript
   export const getTodos = createServerFn({ method: 'GET' })
     .handler(async (): Promise<Todo[]> => {
       const [todos, error] = await TodoStore.getAll()
       if (error) throw new Error(error.message)
       return todos!
     })
   ```

4. **See `client/todo_client.ts`**:
   ```typescript
   export const useTodosQuery = () => {
     return useQuery({
       queryKey: ['todos'],
       queryFn: async () => await getTodos(),
     })
   }
   ```

5. **Finally `routes/index.tsx`**:
   ```typescript
   const { data: todos = [], isLoading, error } = useTodosQuery()
   // Uses UI components to build the complete app
   ```

### 🚀 Adding New Features

Follow the **Go Way**: `core → store → server → client → routes`

**Example: Adding a "categories" feature to todos**

1. **`src/core/todo.ts`** - Add category types and constants
2. **`src/store/todo_store.ts`** - Update database operations for categories
3. **`src/server/todo_handlers.ts`** - Add category-related handlers
4. **`src/client/todo_client.ts`** - Add category React Query hooks
5. **`src/ui/components/`** - Create category-related components
6. **`src/routes/index.tsx`** - Integrate category functionality

Each file has **one clear purpose** and follows the **same patterns** as existing features.

### 🔑 Key Principles

**1. Explicit Error Handling**
- Store layer returns: `[data | null, error | null]`
- No hidden exceptions or magic

**2. Single Responsibility**  
- Each file does exactly one thing
- File names tell the complete story

**3. No Magic**
- Direct imports (no barrel exports)
- Explicit dependencies
- Predictable patterns

**4. Self-Documenting**
- `todo_store.ts` = "I handle todo database operations"
- `todo_handlers.ts` = "I handle todo HTTP requests"
- `todo_client.ts` = "I make todo API calls from React"

### 🛠️ Development Workflow

1. **Read `CLAUDE.md`** for detailed technical documentation
2. **Start with `core/`** to understand domain types  
3. **Follow the data flow** from store → server → client → UI
4. **Use existing patterns** - every domain follows the same structure
5. **Keep it simple** - avoid abstractions, prefer explicit code

### 🎨 UI Development

- Routes use client layer hooks: `useTodosQuery()`, custom UI hooks: `useTodoForm()`, `useTodoActions()`
- Components are small, focused, and reusable
- Custom hooks separate UI logic from presentation
- Client hooks handle optimistic updates and error states

### 📖 More Information

- See `CLAUDE.md` for complete technical documentation
- Each layer follows Go's philosophy of simplicity and clarity
- When in doubt, follow existing patterns - they're consistent across all features

**Welcome to clean, maintainable code! 🎉**
