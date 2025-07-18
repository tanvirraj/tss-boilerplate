import { createServerFn } from '@tanstack/react-start'
import { ProjectService } from './services/projectService'
import {
  addProjectInputSchema,
  projectIdInputSchema,
  projectsListOutputSchema,
  projectOperationOutputSchema,
  deleteOperationOutputSchema,
} from './schemas'
import { z } from 'zod'

export const getProjects = createServerFn({ method: 'GET' }).handler(async () => {
  try {
    const projects = await ProjectService.getAll()
    return projectsListOutputSchema.parse(projects)
  } catch (error) {
    console.error('Failed to fetch projects:', error)
    throw new Error('Failed to fetch projects')
  }
})

export const addProject = createServerFn({ method: 'POST' })
  .validator(addProjectInputSchema)
  .handler(async ({ data }) => {
    try {
      const project = await ProjectService.create(data)
      return projectOperationOutputSchema.parse(project)
    } catch (error) {
      console.error('Failed to add project:', error)
      if (error instanceof z.ZodError) {
        throw new Error(`Validation error: ${error.errors.map(e => e.message).join(', ')}`)
      }
      throw new Error('Failed to add project')
    }
  })

export const deleteProject = createServerFn({ method: 'POST' })
  .validator(projectIdInputSchema)
  .handler(async ({ data }) => {
    try {
      // Prevent deletion of the default project
      if (data === 'default') {
        throw new Error('Cannot delete the default project')
      }
      
      await ProjectService.delete(data)
      return deleteOperationOutputSchema.parse(data)
    } catch (error) {
      console.error('Failed to delete project:', error)
      if (error instanceof z.ZodError) {
        throw new Error(`Validation error: ${error.errors.map(e => e.message).join(', ')}`)
      }
      throw new Error('Failed to delete project')
    }
  })

export const getProjectTodos = createServerFn({ method: 'POST' })
  .validator(projectIdInputSchema)
  .handler(async ({ data }) => {
    try {
      const todos = await ProjectService.getTodosForProject(data)
      return todos
    } catch (error) {
      console.error('Failed to fetch project todos:', error)
      throw new Error('Failed to fetch project todos')
    }
  })

export const getProjectStats = createServerFn({ method: 'POST' })
  .validator(projectIdInputSchema)
  .handler(async ({ data }) => {
    try {
      const stats = await ProjectService.getProjectStats(data)
      return stats
    } catch (error) {
      console.error('Failed to fetch project stats:', error)
      throw new Error('Failed to fetch project stats')
    }
  })