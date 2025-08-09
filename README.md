# TanStack Start Todo App

A production-ready todo application built with Go-inspired architecture principles using TanStack Start and SQLite persistence.

## Features

- **Todo Management**: Full CRUD todo list with SQLite database
- **Go-Inspired Architecture**: Simplified, maintainable code structure following Go's philosophy of simplicity
- **Type Safety**: End-to-end TypeScript with Zod runtime validation
- **Optimistic Updates**: Immediate UI feedback with error handling
- **Minimal Abstraction**: Direct, easy-to-follow code patterns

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

Welcome! This codebase follows Go's philosophy of simplicity, readability, and minimal abstraction. Here's how to get productive on day one.

### 🏗️ Architecture Overview

This project uses a **simplified Go-inspired architecture** with consolidated business logic:

```
Simplified Flow: lib → components → routes

**🎯 Consolidated Business Logic:**
- **lib/** = All business logic consolidated (types, validation, store, API)
- **components/** = Pure UI components 
- **routes/** = Route definitions with inlined logic
- Minimal abstractions, maximum clarity
```

### 📁 Directory Structure

```
src/
├── lib/               # 🎯 START HERE - Business Logic Layer
│   ├── config.ts      # Constants and configuration
│   ├── todo.ts        # Types, validation, and server functions
│   ├── todo-store.ts  # Database operations (CRUD)
│   └── todo-client.ts # React Query hooks (client-side)
├── components/        # 🎨 Pure UI Components
│   ├── ErrorState.tsx    # Error display component
│   ├── LoadingState.tsx  # Loading display component
│   ├── ProgressBar.tsx   # Progress visualization
│   ├── TodoForm.tsx      # Todo input form
│   ├── TodoItem.tsx      # Individual todo item
│   └── TodoList.tsx      # Todo list container
├── db/                # 🗄️ Database layer
│   ├── index.ts       # Database connection
│   └── schema.ts      # Drizzle schema definitions
└── routes/            # 📄 Route definitions
    └── index.tsx      # Todo app with inlined business logic
```

### 🎯 How to Navigate

**For any feature, follow this clean 3-file pattern:**

1. **`lib/todo.ts`** - START HERE - Types, validation, and server functions
2. **`lib/todo-store.ts`** - Database operations (CRUD with Go-style error handling)
3. **`lib/todo-client.ts`** - React Query hooks (client-side state management)
4. **`components/`** - Pure UI components
5. **`routes/index.tsx`** - See how it all comes together with inlined logic

### 🔍 Understanding Features

**Example: Understanding Todos (Clean 3-File Pattern)**

1. **Start with `lib/todo.ts`** (Domain + Server):

   ```typescript
   // Zod schemas for validation
   export const selectTodoSchema = z.object({
     id: z.string().regex(TODO_CONFIG.ID_PATTERN),
     text: z.string().min(1).max(500),
     completed: z.boolean(),
     createdAt: z.string(),
   });

   // TypeScript types inferred from Zod
   export type Todo = z.infer<typeof selectTodoSchema>;

   // Server functions
   export const addTodo = createServerFn({ method: "POST" })
     .validator(addTodoInputSchema)
     .handler(async ({ data }): Promise<Todo> => {
       const [todo, storeError] = await todoStore.create(data);
       return todo!;
     });
   ```

2. **Check `lib/todo-store.ts`** (Database operations):

   ```typescript
   export const todoStore = {
     async getAll(): Promise<TodoResult<Todo[]>> {
       // Returns [todos, null] on success or [null, error] on failure
       // Go-style error handling - no exceptions
     },
     async create(text: string): Promise<TodoResult<Todo>> {
       // Database CRUD with explicit error handling
     }
   };
   ```

3. **Check `lib/todo-client.ts`** (React Query hooks):

   ```typescript
   export const useTodosQuery = () => {
     return useQuery({
       queryKey: QUERY_KEYS.todos,
       queryFn: async () => await getTodos(),
     });
   };

   export const useAddTodoMutation = () => {
     return useMutation({
       mutationFn: async (text: string) => await addTodo({ data: text }),
       onSuccess: (newTodo) => {
         // Optimistic updates handled here
       },
     });
   };
   ```

4. **Finally `routes/index.tsx`** (Clean imports):
   ```typescript
   import { useTodosQuery, useAddTodoMutation } from '../lib/todo-client';
   import { validateTodoText } from '../lib/todo';
   
   const { data: todos = [] } = useTodosQuery();
   const addTodoMutation = useAddTodoMutation();
   
   const handleSubmit = () => addTodoMutation.mutate(text);
   // Crystal clear: client hooks from todo-client, validation from todo
   ```

### 🚀 Adding New Features

Follow the **Clean 3-File Pattern per Domain**:

**For your survey app (user, poll, answer, survey):**

```
src/lib/
├── config.ts
├── user.ts + user-store.ts + user-client.ts
├── poll.ts + poll-store.ts + poll-client.ts
├── answer.ts + answer-store.ts + answer-client.ts
└── survey.ts + survey-store.ts + survey-client.ts
```

**Example: Adding a "poll" domain:**

1. **`lib/poll.ts`** - Poll schemas, types, validation, server functions
2. **`lib/poll-store.ts`** - Poll database operations (CRUD with Go-style errors)
3. **`lib/poll-client.ts`** - Poll React Query hooks (client-side state)
4. **`components/PollForm.tsx`** - Create poll UI components if needed
5. **`routes/polls.tsx`** - Use poll hooks directly with clear imports

**Each domain follows the exact same pattern** - no confusion, easy to scale!

### 🔑 Key Principles

**1. Clean 3-File Pattern per Domain**

- `domain.ts` = Types, validation, server functions (What and How to validate)
- `domain-store.ts` = Database operations (How to persist)  
- `domain-client.ts` = React Query hooks (How to manage client state)
- Crystal clear separation of concerns

**2. Explicit Error Handling**

- Store layer returns: `[data | null, error | null]`
- No hidden exceptions or magic
- Go-style error handling throughout

**3. Minimal Abstraction**

- Business logic inlined directly in route components
- No unnecessary custom hooks for simple operations
- Direct usage of lib functions

**4. Single Responsibility**

- Each file does exactly one thing
- File names tell the complete story

**5. No Magic**

- Direct imports (no barrel exports)
- Explicit dependencies
- Predictable patterns

**6. Self-Documenting**

- `lib/todo.ts` = "I define what a todo is and how to validate it + server functions"
- `lib/todo-store.ts` = "I handle todo database operations with Go-style errors"
- `lib/todo-client.ts` = "I manage todo client state with React Query"
- `components/` = "I contain pure UI components"
- `routes/` = "I define routes with clear imports and inlined logic"

### 🛠️ Development Workflow

1. **Read `CLAUDE.md`** for detailed technical documentation
2. **Start with `lib/domain.ts`** to understand types, validation, server functions
3. **Check `lib/domain-store.ts`** for database operations  
4. **Check `lib/domain-client.ts`** for React Query hooks
5. **Use existing patterns** - every domain follows the same 3-file structure
6. **Keep it simple** - clear separation, no unnecessary abstractions
7. **Import with intent** - clear distinction between server/client concerns

### 🎨 UI Development

- Routes import client hooks: `import { useTodosQuery } from '../lib/todo-client'`
- Routes import validation: `import { validateTodoText } from '../lib/todo'`  
- Components are pure and focused on presentation
- Business logic inlined in routes for simple operations
- Crystal clear import intent - no confusion about server vs client code

### 📖 More Information

- See `CLAUDE.md` for complete technical documentation
- Each layer follows Go's philosophy of simplicity and clarity
- When in doubt, follow existing patterns - they're consistent and minimal

### 🎯 Clean 3-File Pattern Benefits

The new 3-file per domain pattern eliminates confusion while maintaining clarity:

**Before (Mixed server/client in one file):**

- `api.ts` with both server functions and client hooks - confusing!
- Hard to know what runs where (server vs browser)
- One giant file for complex domains

**After (Clean separation per domain):**

- `domain.ts` = Types + validation + server functions (server concerns)
- `domain-store.ts` = Database operations (persistence layer)
- `domain-client.ts` = React Query hooks (client concerns)

**Key Advantages:**

- ✅ **Mental Clarity**: Server code separate from client code
- ✅ **Import Intent**: Clear distinction in imports (`from './todo-client'` vs `from './todo'`)
- ✅ **Manageable Files**: Each file 60-150 lines - perfect for human cognition
- ✅ **Consistent Pattern**: Every domain follows exact same structure
- ✅ **Easy Scaling**: Add poll.ts + poll-store.ts + poll-client.ts, done!
- ✅ **Go Philosophy**: Simple, predictable, no magic

**Welcome to crystal clear, scalable code! 🎉**
