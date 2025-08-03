# TanStack Start Todo App

A production-ready todo application built with Go-inspired architecture principles using TanStack Start and SQLite persistence.

## Features

- **Todo Management**: Full CRUD todo list with SQLite database
- **Go-Inspired Architecture**: Clean, maintainable code structure following Go's philosophy
- **Type Safety**: End-to-end TypeScript with Zod runtime validation and unified schemas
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

**🎯 Unified Schema Architecture:**
- **core/** = Single source of truth for all types, validation, and constants using Zod
- **db/schema.ts** = Database structure only (no type exports)
- All TypeScript types inferred from Zod schemas
- Runtime validation powered by Zod with excellent error messages
```

### 📁 Directory Structure

```
src/
├── core/              # 🎯 START HERE - Unified Zod schemas (SINGLE SOURCE OF TRUTH)
│   └── todo.ts        # Todo Zod schemas, types, validation, constants
├── store/             # 💾 Data persistence with explicit error handling
│   └── todo_store.ts  # Database operations returning [data|null, error|null]
├── server/            # 🔌 HTTP handlers with Zod validation
│   └── todo_handlers.ts # Todo API endpoints with direct Zod validation
├── client/            # 🌐 React Query hooks for API calls
│   └── todo_client.ts # Todo React Query hooks with optimistic updates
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
│   └── schema.ts      # Drizzle schema definitions (database structure only)
└── routes/            # 📄 Route components
    └── index.tsx      # Todo app home page
```

### 🎯 How to Navigate

**For any feature, follow this path:**

1. **`core/todo.ts`** - START HERE - Single source of truth for types, validation, and constants
2. **`store/todo_store.ts`** - See how todos are persisted in SQLite
3. **`server/todo_handlers.ts`** - Check the todo API endpoints with Zod validation
4. **`client/todo_client.ts`** - Look at the React Query hooks
5. **`ui/components/`** - See the reusable UI components
6. **`routes/index.tsx`** - See how it all comes together

### 🔍 Understanding Features

**Example: Understanding Todos**

1. **Start with `core/todo.ts`** (SINGLE SOURCE OF TRUTH):

   ```typescript
   // Zod schemas for validation
   export const selectTodoSchema = z.object({
     id: z
       .string()
       .regex(TODO_ID_PATTERN, "Todo ID must be a valid number string"),
     text: z.string().min(1, "Todo text cannot be empty"),
     completed: z.boolean(),
     createdAt: z.string(),
   });

   // TypeScript types inferred from Zod
   export type Todo = z.infer<typeof selectTodoSchema>;
   export type NewTodo = z.infer<typeof insertTodoSchema>;

   // Validation functions
   export const validateTodoText = (text: unknown): TodoResult<string> => {
     // Zod-powered validation with excellent error messages
   };
   ```

2. **Check `store/todo_store.ts`**:

   ```typescript
   async getAll(): Promise<TodoResult<Todo[]>> {
     // Returns [todos, null] on success or [null, error] on failure
     // Uses types from schemas/todo.ts
   }
   ```

3. **Look at `server/todo_handlers.ts`**:

   ```typescript
   export const addTodo = createServerFn({ method: "POST" })
     .validator(addTodoInputSchema) // Direct Zod validation
     .handler(async ({ data }): Promise<Todo> => {
       // data is already validated and transformed by Zod
       const [todo, storeError] = await TodoStore.create(data);
       if (storeError) throw new Error(storeError.message);
       return todo!;
     });
   ```

4. **See `client/todo_client.ts`**:

   ```typescript
   export const useTodosQuery = () => {
     return useQuery({
       queryKey: ["todos"],
       queryFn: async () => await getTodos(),
     });
   };
   ```

5. **Finally `routes/index.tsx`**:
   ```typescript
   const { data: todos = [], isLoading, error } = useTodosQuery();
   // Uses UI components to build the complete app
   ```

### 🚀 Adding New Features

Follow the **Unified Schema Way**: `core → store → server → client → routes`

**Example: Adding a "categories" feature to todos**

1. **`src/core/todo.ts`** - Add category Zod schemas, types, and validation (SINGLE SOURCE)
2. **`src/store/todo_store.ts`** - Update database operations for categories
3. **`src/server/todo_handlers.ts`** - Add category handlers with direct Zod validation
4. **`src/client/todo_client.ts`** - Add category React Query hooks
5. **`src/ui/components/`** - Create category-related components
6. **`src/routes/index.tsx`** - Integrate category functionality

Each file has **one clear purpose** and follows the **unified schema pattern** where all types and validation originate from Zod schemas in the core layer.

### 🔑 Key Principles

**1. Single Source of Truth (NEW)**

- All types, validation, and constants defined in `core/` using Zod
- Database schema drives structure, Zod schemas drive types and validation
- No duplicate type definitions across the codebase

**2. Explicit Error Handling**

- Store layer returns: `[data | null, error | null]`
- No hidden exceptions or magic

**3. Runtime Type Safety (NEW)**

- Zod provides runtime validation with excellent error messages
- TypeScript types automatically inferred from Zod schemas
- API endpoints use direct Zod validation

**4. Single Responsibility**

- Each file does exactly one thing
- File names tell the complete story

**5. No Magic**

- Direct imports (no barrel exports)
- Explicit dependencies
- Predictable patterns

**6. Self-Documenting**

- `core/todo.ts` = "I define todo types, validation, and constants"
- `todo_store.ts` = "I handle todo database operations"
- `todo_handlers.ts` = "I handle todo HTTP requests with Zod validation"
- `todo_client.ts` = "I make todo API calls from React"

### 🛠️ Development Workflow

1. **Read `CLAUDE.md`** for detailed technical documentation
2. **Start with `core/`** to understand domain types, validation, and constants (SINGLE SOURCE)
3. **Follow the data flow** from core → store → server → client → UI
4. **Use existing patterns** - every domain follows the unified schema structure
5. **Keep it simple** - avoid abstractions, prefer explicit code
6. **Define once, use everywhere** - all types come from Zod schemas

### 🎨 UI Development

- Routes use client layer hooks: `useTodosQuery()`, custom UI hooks: `useTodoForm()`, `useTodoActions()`
- Components are small, focused, and reusable
- Custom hooks separate UI logic from presentation
- Client hooks handle optimistic updates and error states

### 📖 More Information

- See `CLAUDE.md` for complete technical documentation
- Each layer follows Go's philosophy of simplicity and clarity
- When in doubt, follow existing patterns - they're consistent across all features

### 🎯 Unified Schema Benefits

The new unified schema architecture eliminates triple redundancy and provides:

**Before (3 separate schemas):**

- Manual TypeScript types in `core/todo.ts`
- Drizzle inferred types in `db/schema.ts`
- Manual validation in `shared/validation.ts`

**After (Single source of truth):**

- Zod schemas in `core/todo.ts` generate everything
- TypeScript types automatically inferred
- Runtime validation with excellent error messages
- Database schema alignment ensured
- No duplicate definitions

**Key Advantages:**

- ✅ **DRY Principle**: Define once, use everywhere
- ✅ **Type Safety**: Compile-time and runtime validation
- ✅ **Maintainability**: Change schema once, everything updates
- ✅ **Consistency**: Types and validation always in sync
- ✅ **Developer Experience**: Better error messages and IntelliSense

**Welcome to clean, maintainable code! 🎉**
