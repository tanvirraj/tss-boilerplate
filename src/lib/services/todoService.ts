import { eq } from 'drizzle-orm'
import { db, schema } from '../../db'
import type { Todo, NewTodo } from '../types'

export class TodoService {
  static async getAll(): Promise<Todo[]> {
    return await db.select()
      .from(schema.todos)
      .orderBy(schema.todos.createdAt)
  }

  static async create(text: string, projectId?: string): Promise<Todo> {
    const newTodo: NewTodo = {
      id: Date.now().toString(),
      text: text.trim(),
      completed: false,
      projectId: projectId || 'default',
      createdAt: new Date().toISOString()
    }
    
    await db.insert(schema.todos).values(newTodo)
    return newTodo as Todo
  }

  static async getAllForProject(projectId: string): Promise<Todo[]> {
    return await db.select()
      .from(schema.todos)
      .where(eq(schema.todos.projectId, projectId))
      .orderBy(schema.todos.createdAt)
  }

  static async toggle(id: string): Promise<Todo> {
    const todo = await db.select()
      .from(schema.todos)
      .where(eq(schema.todos.id, id))
      .get()
    
    if (!todo) {
      throw new Error('Todo not found')
    }
    
    const updatedTodo = { ...todo, completed: !todo.completed }
    
    await db.update(schema.todos)
      .set({ completed: updatedTodo.completed })
      .where(eq(schema.todos.id, id))
    
    return updatedTodo
  }

  static async delete(id: string): Promise<void> {
    const result = await db.delete(schema.todos)
      .where(eq(schema.todos.id, id))
    
    // Note: better-sqlite3 doesn't return affected rows info like some other drivers
    // so we'll trust the operation succeeded if no error was thrown
  }

  static async getById(id: string): Promise<Todo | null> {
    const todo = await db.select()
      .from(schema.todos)
      .where(eq(schema.todos.id, id))
      .get()
    
    return todo || null
  }
}