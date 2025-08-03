export type Todo = {
  id: string
  text: string
  completed: boolean
  createdAt: string
}

export type NewTodo = {
  id: string
  text: string
  completed?: boolean
  createdAt?: string
}

export const TODO_TEXT_MIN_LENGTH = 1
export const TODO_TEXT_MAX_LENGTH = 500

export const TODO_ID_PATTERN = /^\d+$/

export type TodoError = {
  code: 'VALIDATION_ERROR' | 'NOT_FOUND' | 'STORAGE_ERROR'
  message: string
}

export type TodoResult<T> = [T | null, TodoError | null]