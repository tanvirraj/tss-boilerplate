import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getTodos, addTodo, toggleTodo, deleteTodo } from '../server/todo_handlers'
import type { Todo } from '../core/todo'

const QUERY_KEYS = {
  todos: ['todos'] as const,
}

export const useTodosQuery = () => {
  return useQuery({
    queryKey: QUERY_KEYS.todos,
    queryFn: async () => await getTodos(),
  })
}

export const useAddTodoMutation = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (text: string) => {
      return await addTodo({ data: text })
    },
    onSuccess: (newTodo) => {
      queryClient.setQueryData<Todo[]>(
        QUERY_KEYS.todos,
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

export const useToggleTodoMutation = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (todoId: string) => {
      return await toggleTodo({ data: todoId })
    },
    onSuccess: (updatedTodo) => {
      queryClient.setQueryData<Todo[]>(
        QUERY_KEYS.todos,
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

export const useDeleteTodoMutation = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (todoId: string) => {
      return await deleteTodo({ data: todoId })
    },
    onSuccess: (deletedTodoId) => {
      queryClient.setQueryData<Todo[]>(
        QUERY_KEYS.todos,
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