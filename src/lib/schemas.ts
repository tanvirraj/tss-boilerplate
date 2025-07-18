import { z } from 'zod'
import { createInsertSchema, createSelectSchema } from 'drizzle-zod'
import { todos, projects } from '../db/schema'

// Base schemas auto-generated from Drizzle table definitions
const _selectTodoSchema = createSelectSchema(todos)
const _insertTodoSchema = createInsertSchema(todos)
const _selectProjectSchema = createSelectSchema(projects)
const _insertProjectSchema = createInsertSchema(projects)

// Project schemas
export const selectProjectSchema = z.object({
  id: z.string(),
  name: z.string(),
  createdAt: z.string(),
})

export const insertProjectSchema = z.object({
  id: z.string(),
  name: z.string(),
  createdAt: z.string().optional(),
})

// Todo schemas (updated with project relationship)
export const selectTodoSchema = z.object({
  id: z.string(),
  text: z.string(),
  completed: z.boolean(),
  projectId: z.string().nullable(),
  createdAt: z.string(),
})

export const insertTodoSchema = z.object({
  id: z.string(),
  text: z.string(),
  completed: z.boolean().optional(),
  projectId: z.string().nullable().optional(),
  createdAt: z.string().optional(),
})

// API-specific input validation schemas
export const addTodoInputSchema = z.object({
  text: z.string()
    .min(1, 'Todo text cannot be empty')
    .max(500, 'Todo text must be less than 500 characters')
    .transform(val => val.trim()),
  projectId: z.string().optional()
})

export const addProjectInputSchema = z.string()
  .min(1, 'Project name cannot be empty')
  .max(100, 'Project name must be less than 100 characters')
  .transform(val => val.trim())

export const todoIdInputSchema = z.string()
  .min(1, 'Todo ID is required')
  .regex(/^\d+$/, 'Todo ID must be a valid number string')

export const projectIdInputSchema = z.string()
  .min(1, 'Project ID is required')

// Output validation schemas
export const todosListOutputSchema = z.array(selectTodoSchema)
export const todoOperationOutputSchema = selectTodoSchema
export const deleteOperationOutputSchema = z.string()
export const projectsListOutputSchema = z.array(selectProjectSchema)
export const projectOperationOutputSchema = selectProjectSchema

// Error response schema
export const errorResponseSchema = z.object({
  message: z.string(),
  code: z.string().optional(),
  details: z.unknown().optional(),
})

// Type inference from schemas
export type Project = z.infer<typeof selectProjectSchema>
export type NewProject = z.infer<typeof insertProjectSchema>
export type Todo = z.infer<typeof selectTodoSchema>
export type NewTodo = z.infer<typeof insertTodoSchema>
export type AddTodoInput = z.infer<typeof addTodoInputSchema>
export type AddProjectInput = z.infer<typeof addProjectInputSchema>
export type TodoIdInput = z.infer<typeof todoIdInputSchema>
export type ProjectIdInput = z.infer<typeof projectIdInputSchema>
export type TodosListOutput = z.infer<typeof todosListOutputSchema>
export type TodoOperationOutput = z.infer<typeof todoOperationOutputSchema>
export type DeleteOperationOutput = z.infer<typeof deleteOperationOutputSchema>
export type ProjectsListOutput = z.infer<typeof projectsListOutputSchema>
export type ProjectOperationOutput = z.infer<typeof projectOperationOutputSchema>
export type ErrorResponse = z.infer<typeof errorResponseSchema>