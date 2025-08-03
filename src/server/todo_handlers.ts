import { createServerFn } from "@tanstack/react-start";
import type { Todo } from "../core/todo";
import { validateTodoId, validateTodoText } from "../shared/validation";
import { TodoStore } from "../store/todo_store";

export const getTodos = createServerFn({ method: "GET" }).handler(
  async (): Promise<Todo[]> => {
    const [todos, error] = await TodoStore.getAll();

    if (error) {
      throw new Error(`Failed to fetch todos: ${error.message}`);
    }

    return todos!;
  }
);

export const addTodo = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    if (typeof data !== "string") {
      throw new Error("Todo text must be a string");
    }
    return data;
  })
  .handler(async ({ data }): Promise<Todo> => {
    const [validText, validationError] = validateTodoText(data);

    if (validationError) {
      throw new Error(validationError.message);
    }

    const [todo, storeError] = await TodoStore.create(validText!);

    if (storeError) {
      throw new Error(`Failed to create todo: ${storeError.message}`);
    }

    return todo!;
  });

export const toggleTodo = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    if (typeof data !== "string") {
      throw new Error("Todo ID must be a string");
    }
    return data;
  })
  .handler(async ({ data }): Promise<Todo> => {
    const [validId, validationError] = validateTodoId(data);

    if (validationError) {
      throw new Error(validationError.message);
    }

    const [todo, storeError] = await TodoStore.toggle(validId!);

    if (storeError) {
      throw new Error(`Failed to toggle todo: ${storeError.message}`);
    }

    return todo!;
  });

export const deleteTodo = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    if (typeof data !== "string") {
      throw new Error("Todo ID must be a string");
    }
    return data;
  })
  .handler(async ({ data }): Promise<string> => {
    const [validId, validationError] = validateTodoId(data);

    if (validationError) {
      throw new Error(validationError.message);
    }

    const [deletedId, storeError] = await TodoStore.delete(validId!);

    if (storeError) {
      throw new Error(`Failed to delete todo: ${storeError.message}`);
    }

    return deletedId!;
  });
