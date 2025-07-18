import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";
import { todos } from "../db/schema";

// Base schemas auto-generated from Drizzle table definitions
const _selectTodoSchema = createSelectSchema(todos);
const _insertTodoSchema = createInsertSchema(todos);

// Todo schemas (simplified without project relationship)
export const selectTodoSchema = z.object({
  id: z.string(),
  text: z.string(),
  completed: z.boolean(),
  createdAt: z.string(),
});

export const insertTodoSchema = z.object({
  id: z.string(),
  text: z.string(),
  completed: z.boolean().optional(),
  createdAt: z.string().optional(),
});

// API-specific input validation schemas
export const addTodoInputSchema = z
  .string()
  .min(1, "Todo text cannot be empty")
  .max(500, "Todo text must be less than 500 characters")
  .transform((val) => val.trim());

export const todoIdInputSchema = z
  .string()
  .min(1, "Todo ID is required")
  .regex(/^\d+$/, "Todo ID must be a valid number string");

// Output validation schemas
export const todosListOutputSchema = z.array(selectTodoSchema);
export const todoOperationOutputSchema = selectTodoSchema;
export const deleteOperationOutputSchema = z.string();

// Error response schema
export const errorResponseSchema = z.object({
  message: z.string(),
  code: z.string().optional(),
  details: z.unknown().optional(),
});

// Type inference from schemas
export type Todo = z.infer<typeof selectTodoSchema>;
export type NewTodo = z.infer<typeof insertTodoSchema>;
export type AddTodoInput = z.infer<typeof addTodoInputSchema>;
export type TodoIdInput = z.infer<typeof todoIdInputSchema>;
export type TodosListOutput = z.infer<typeof todosListOutputSchema>;
export type TodoOperationOutput = z.infer<typeof todoOperationOutputSchema>;
export type DeleteOperationOutput = z.infer<typeof deleteOperationOutputSchema>;
export type ErrorResponse = z.infer<typeof errorResponseSchema>;
