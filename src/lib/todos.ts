import { createServerFn } from '@tanstack/react-start'
import { TodoService } from './services/todoService'
import {
  addTodoInputSchema,
  todoIdInputSchema,
  todosListOutputSchema,
  todoOperationOutputSchema,
  deleteOperationOutputSchema,
  errorResponseSchema
} from './schemas'
import { z } from 'zod'

export const getTodos = createServerFn({ method: 'GET' }).handler(async () => {
  try {
    const todos = await TodoService.getAll()
    return todosListOutputSchema.parse(todos)
  } catch (error) {
    console.error('Failed to fetch todos:', error)
    throw new Error('Failed to fetch todos')
  }
})

export const addTodo = createServerFn({ method: 'POST' })
  .validator(addTodoInputSchema)
  .handler(async ({ data }) => {
    try {
      const todo = await TodoService.create(data.text, data.projectId)
      return todoOperationOutputSchema.parse(todo)
    } catch (error) {
      console.error('Failed to add todo:', error)
      if (error instanceof z.ZodError) {
        throw new Error(`Validation error: ${error.errors.map(e => e.message).join(', ')}`)
      }
      throw new Error('Failed to add todo')
    }
  })

export const getTodosForProject = createServerFn({ method: 'POST' })
  .validator(z.string().min(1))
  .handler(async ({ data }) => {
    try {
      const todos = await TodoService.getAllForProject(data)
      return todosListOutputSchema.parse(todos)
    } catch (error) {
      console.error('Failed to fetch todos for project:', error)
      throw new Error('Failed to fetch todos for project')
    }
  })

export const toggleTodo = createServerFn({ method: 'POST' })
  .validator(todoIdInputSchema)
  .handler(async ({ data }) => {
    try {
      const todo = await TodoService.toggle(data)
      return todoOperationOutputSchema.parse(todo)
    } catch (error) {
      console.error('Failed to toggle todo:', error)
      if (error instanceof z.ZodError) {
        throw new Error(`Validation error: ${error.errors.map(e => e.message).join(', ')}`)
      }
      throw new Error('Failed to toggle todo')
    }
  })

export const deleteTodo = createServerFn({ method: 'POST' })
  .validator(todoIdInputSchema)
  .handler(async ({ data }) => {
    try {
      await TodoService.delete(data)
      return deleteOperationOutputSchema.parse(data)
    } catch (error) {
      console.error('Failed to delete todo:', error)
      if (error instanceof z.ZodError) {
        throw new Error(`Validation error: ${error.errors.map(e => e.message).join(', ')}`)
      }
      throw new Error('Failed to delete todo')
    }
  })