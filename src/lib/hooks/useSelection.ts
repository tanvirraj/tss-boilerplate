import { useState, useCallback } from 'react'

export const useSelection = <T>(initialValue: T) => {
  const [selected, setSelected] = useState<T>(initialValue)
  
  const select = useCallback((value: T) => {
    setSelected(value)
  }, [])
  
  const isSelected = useCallback((value: T) => {
    return selected === value
  }, [selected])
  
  return {
    selected,
    select,
    isSelected,
  }
}