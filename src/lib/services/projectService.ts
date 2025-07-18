import { eq } from 'drizzle-orm'
import { db, schema } from '../../db'
import type { Project, NewProject } from '../types'

export class ProjectService {
  static async getAll(): Promise<Project[]> {
    return await db.select()
      .from(schema.projects)
      .orderBy(schema.projects.createdAt)
  }

  static async create(name: string): Promise<Project> {
    const newProject: NewProject = {
      id: Date.now().toString(),
      name: name.trim(),
      createdAt: new Date().toISOString()
    }
    
    await db.insert(schema.projects).values(newProject)
    return newProject as Project
  }

  static async delete(id: string): Promise<void> {
    // First, move todos from this project to the default project
    await db.update(schema.todos)
      .set({ projectId: 'default' })
      .where(eq(schema.todos.projectId, id))
    
    // Then delete the project
    await db.delete(schema.projects)
      .where(eq(schema.projects.id, id))
  }

  static async getById(id: string): Promise<Project | null> {
    const project = await db.select()
      .from(schema.projects)
      .where(eq(schema.projects.id, id))
      .get()
    
    return project || null
  }

  static async getTodosForProject(projectId: string) {
    return await db.select()
      .from(schema.todos)
      .where(eq(schema.todos.projectId, projectId))
      .orderBy(schema.todos.createdAt)
  }

  static async getProjectStats(projectId: string): Promise<{
    totalTodos: number
    completedTodos: number
    completionPercentage: number
  }> {
    const todos = await this.getTodosForProject(projectId)
    const totalTodos = todos.length
    const completedTodos = todos.filter(todo => todo.completed).length
    const completionPercentage = totalTodos > 0 ? (completedTodos / totalTodos) * 100 : 0
    
    return {
      totalTodos,
      completedTodos,
      completionPercentage
    }
  }
}