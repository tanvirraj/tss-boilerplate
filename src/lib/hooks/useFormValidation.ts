import { useState, useCallback } from 'react'
import { z } from 'zod'

export interface ValidationResult<T> {
  success: boolean
  data?: T
  error?: string
}

export const useFormValidation = <T>(schema: z.ZodSchema<T>) => {
  const [error, setError] = useState<string | null>(null)
  
  const validate = useCallback((input: unknown): ValidationResult<T> => {
    try {
      const validatedData = schema.parse(input)
      setError(null)
      return { success: true, data: validatedData }
    } catch (validationError) {
      if (validationError instanceof z.ZodError) {
        const errorMessage = validationError.errors.map(e => e.message).join(', ')
        setError(errorMessage)
        return { success: false, error: errorMessage }
      }
      const fallbackError = 'Invalid input'
      setError(fallbackError)
      return { success: false, error: fallbackError }
    }
  }, [schema])
  
  const clearError = useCallback(() => {
    setError(null)
  }, [])
  
  return {
    validate,
    clearError,
    error,
    hasError: !!error,
  }
}