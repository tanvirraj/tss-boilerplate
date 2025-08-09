import { z } from "zod";
import { createServerFn } from "@tanstack/react-start";
import { TODO_CONFIG } from "./config";
import { todoStore } from "./todo-store";

// Types and Schemas
export const selectTodoSchema = z.object({
  id: z
    .string()
    .regex(TODO_CONFIG.ID_PATTERN, "Todo ID must be a valid number string"),
  text: z
    .string()
    .min(TODO_CONFIG.TEXT_MIN_LENGTH, "Todo text cannot be empty")
    .max(
      TODO_CONFIG.TEXT_MAX_LENGTH,
      `Todo text must be less than ${TODO_CONFIG.TEXT_MAX_LENGTH} characters`
    ),
  completed: z.boolean(),
  createdAt: z.string(),
});

export const insertTodoSchema = z.object({
  id: z
    .string()
    .regex(TODO_CONFIG.ID_PATTERN, "Todo ID must be a valid number string"),
  text: z
    .string()
    .min(TODO_CONFIG.TEXT_MIN_LENGTH, "Todo text cannot be empty")
    .max(
      TODO_CONFIG.TEXT_MAX_LENGTH,
      `Todo text must be less than ${TODO_CONFIG.TEXT_MAX_LENGTH} characters`
    )
    .transform((val) => val.trim()),
  completed: z.boolean().optional(),
  createdAt: z.string().optional(),
});

export const addTodoInputSchema = z
  .string()
  .min(TODO_CONFIG.TEXT_MIN_LENGTH, "Todo text cannot be empty")
  .max(
    TODO_CONFIG.TEXT_MAX_LENGTH,
    `Todo text must be less than ${TODO_CONFIG.TEXT_MAX_LENGTH} characters`
  )
  .transform((val) => val.trim());

export const todoIdInputSchema = z
  .string()
  .min(1, "Todo ID is required")
  .regex(TODO_CONFIG.ID_PATTERN, "Todo ID must be a valid number string");

export const errorResponseSchema = z.object({
  code: z.enum(["VALIDATION_ERROR", "NOT_FOUND", "STORAGE_ERROR"]),
  message: z.string(),
});

export type Todo = z.infer<typeof selectTodoSchema>;
export type NewTodo = z.infer<typeof insertTodoSchema>;
export type TodoError = z.infer<typeof errorResponseSchema>;
export type TodoResult<T> = [T | null, TodoError | null];

// Validation Functions
export const validateTodoText = (text: unknown): TodoResult<string> => {
  try {
    const result = addTodoInputSchema.parse(text);
    return [result, null];
  } catch (error) {
    if (error instanceof z.ZodError) {
      return [
        null,
        {
          code: "VALIDATION_ERROR",
          message: error.errors[0]?.message || "Invalid todo text",
        },
      ];
    }
    return [null, { code: "VALIDATION_ERROR", message: "Invalid todo text" }];
  }
};

export const validateTodoId = (id: unknown): TodoResult<string> => {
  try {
    const result = todoIdInputSchema.parse(id);
    return [result, null];
  } catch (error) {
    if (error instanceof z.ZodError) {
      return [
        null,
        {
          code: "VALIDATION_ERROR",
          message: error.errors[0]?.message || "Invalid todo ID",
        },
      ];
    }
    return [null, { code: "VALIDATION_ERROR", message: "Invalid todo ID" }];
  }
};

// Server Functions
export const getTodos = createServerFn({ method: "GET" }).handler(
  async (): Promise<Todo[]> => {
    const [todos, error] = await todoStore.getAll();

    if (error) {
      throw new Error(`Failed to fetch todos: ${error.message}`);
    }

    return todos!;
  }
);

export const addTodo = createServerFn({ method: "POST" })
  .validator(addTodoInputSchema)
  .handler(async ({ data }): Promise<Todo> => {
    const [todo, storeError] = await todoStore.create(data);

    if (storeError) {
      throw new Error(`Failed to create todo: ${storeError.message}`);
    }

    return todo!;
  });

export const toggleTodo = createServerFn({ method: "POST" })
  .validator(todoIdInputSchema)
  .handler(async ({ data }): Promise<Todo> => {
    const [todo, storeError] = await todoStore.toggle(data);

    if (storeError) {
      throw new Error(`Failed to toggle todo: ${storeError.message}`);
    }

    return todo!;
  });

export const deleteTodo = createServerFn({ method: "POST" })
  .validator(todoIdInputSchema)
  .handler(async ({ data }): Promise<string> => {
    const [deletedId, storeError] = await todoStore.delete(data);

    if (storeError) {
      throw new Error(`Failed to delete todo: ${storeError.message}`);
    }

    return deletedId!;
  });

