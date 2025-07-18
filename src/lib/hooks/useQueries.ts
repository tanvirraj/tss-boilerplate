import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { z } from 'zod'
import {
  addTodo,
  toggleTodo,
  deleteTodo,
  getTodos,
} from '../todos'
import {
  addTodoInputSchema,
  type Todo,
  type AddTodoInput,
} from '../schemas'

// Query Keys - centralized for better cache management
export const queryKeys = {
  todos: ['todos'] as const,
}

// Todos Queries
export const useTodos = () => {
  return useQuery({
    queryKey: queryKeys.todos,
    queryFn: async () => await getTodos(),
    // Rely on global configuration for staleTime
  })
}

// Todos Mutations
export const useAddTodo = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (text: string) => {
      const validatedText = addTodoInputSchema.parse(text)
      return await addTodo({ data: validatedText })
    },
    onSuccess: (newTodo) => {
      // Optimistically update todos cache
      queryClient.setQueryData<Todo[]>(
        queryKeys.todos,
        (oldTodos) => {
          return oldTodos ? [...oldTodos, newTodo] : [newTodo]
        }
      )
    },
    onError: (error) => {
      console.error('Failed to add todo:', error)
    },
  })
}

export const useToggleTodo = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (todoId: string) => {
      return await toggleTodo({ data: todoId })
    },
    onSuccess: (updatedTodo) => {
      // Update todos cache
      queryClient.setQueryData<Todo[]>(
        queryKeys.todos,
        (oldTodos) => {
          return oldTodos?.map(todo => 
            todo.id === updatedTodo.id ? updatedTodo : todo
          ) || []
        }
      )
    },
    onError: (error) => {
      console.error('Failed to toggle todo:', error)
    },
  })
}

export const useDeleteTodo = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (todoId: string) => {
      return await deleteTodo({ data: todoId })
    },
    onSuccess: (deletedTodoId, variables) => {
      // Remove todo from cache
      queryClient.setQueryData<Todo[]>(
        queryKeys.todos,
        (oldTodos) => {
          return oldTodos?.filter(todo => todo.id !== deletedTodoId) || []
        }
      )
    },
    onError: (error) => {
      console.error('Failed to delete todo:', error)
    },
  })
}

// Utility hook for invalidating queries
export const useInvalidateQueries = () => {
  const queryClient = useQueryClient()
  
  return {
    invalidateTodos: () => queryClient.invalidateQueries({ queryKey: queryKeys.todos }),
    invalidateAll: () => queryClient.invalidateQueries(),
  }
}