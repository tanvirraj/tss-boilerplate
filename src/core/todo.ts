import { z } from "zod";

// Constants (keep these for reuse)
export const TODO_TEXT_MIN_LENGTH = 1;
export const TODO_TEXT_MAX_LENGTH = 500;
export const TODO_ID_PATTERN = /^\d+$/;

// Base Zod schemas aligned with database schema
export const selectTodoSchema = z.object({
  id: z
    .string()
    .regex(TODO_ID_PATTERN, "Todo ID must be a valid number string"),
  text: z
    .string()
    .min(TODO_TEXT_MIN_LENGTH, "Todo text cannot be empty")
    .max(
      TODO_TEXT_MAX_LENGTH,
      `Todo text must be less than ${TODO_TEXT_MAX_LENGTH} characters`
    ),
  completed: z.boolean(),
  createdAt: z.string(),
});

export const insertTodoSchema = z.object({
  id: z
    .string()
    .regex(TODO_ID_PATTERN, "Todo ID must be a valid number string"),
  text: z
    .string()
    .min(TODO_TEXT_MIN_LENGTH, "Todo text cannot be empty")
    .max(
      TODO_TEXT_MAX_LENGTH,
      `Todo text must be less than ${TODO_TEXT_MAX_LENGTH} characters`
    )
    .transform((val) => val.trim()),
  completed: z.boolean().optional(),
  createdAt: z.string().optional(),
});

// API-specific validation schemas
export const addTodoInputSchema = z
  .string()
  .min(TODO_TEXT_MIN_LENGTH, "Todo text cannot be empty")
  .max(
    TODO_TEXT_MAX_LENGTH,
    `Todo text must be less than ${TODO_TEXT_MAX_LENGTH} characters`
  )
  .transform((val) => val.trim());

export const todoIdInputSchema = z
  .string()
  .min(1, "Todo ID is required")
  .regex(TODO_ID_PATTERN, "Todo ID must be a valid number string");

// Output validation schemas
export const todosListOutputSchema = z.array(selectTodoSchema);
export const todoOperationOutputSchema = selectTodoSchema;

// Error response schema
export const errorResponseSchema = z.object({
  code: z.enum(["VALIDATION_ERROR", "NOT_FOUND", "STORAGE_ERROR"]),
  message: z.string(),
});

// Type inference from schemas (these replace your manual types)
export type Todo = z.infer<typeof selectTodoSchema>;
export type NewTodo = z.infer<typeof insertTodoSchema>;
export type TodoError = z.infer<typeof errorResponseSchema>;
export type TodoResult<T> = [T | null, TodoError | null];

// Validation helper functions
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
