import {
  TODO_ID_PATTERN,
  TODO_TEXT_MAX_LENGTH,
  TODO_TEXT_MIN_LENGTH,
  type TodoError,
} from "../core/todo";

export const validateTodoText = (
  text: string
): [string | null, TodoError | null] => {
  if (typeof text !== "string") {
    return [
      null,
      { code: "VALIDATION_ERROR", message: "Todo text must be a string" },
    ];
  }

  const trimmed = text.trim();

  if (trimmed.length < TODO_TEXT_MIN_LENGTH) {
    return [
      null,
      { code: "VALIDATION_ERROR", message: "Todo text cannot be empty" },
    ];
  }

  if (trimmed.length > TODO_TEXT_MAX_LENGTH) {
    return [
      null,
      {
        code: "VALIDATION_ERROR",
        message: `Todo text must be less than ${TODO_TEXT_MAX_LENGTH} characters`,
      },
    ];
  }

  return [trimmed, null];
};

export const validateTodoId = (
  id: string
): [string | null, TodoError | null] => {
  if (typeof id !== "string") {
    return [
      null,
      { code: "VALIDATION_ERROR", message: "Todo ID must be a string" },
    ];
  }

  if (id.length === 0) {
    return [null, { code: "VALIDATION_ERROR", message: "Todo ID is required" }];
  }

  if (!TODO_ID_PATTERN.test(id)) {
    return [
      null,
      {
        code: "VALIDATION_ERROR",
        message: "Todo ID must be a valid number string",
      },
    ];
  }

  return [id, null];
};
