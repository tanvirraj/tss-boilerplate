export const TODO_CONFIG = {
  TEXT_MIN_LENGTH: 1,
  TEXT_MAX_LENGTH: 500,
  ID_PATTERN: /^\d+$/,
} as const;

export const QUERY_KEYS = {
  todos: ['todos'] as const,
} as const;