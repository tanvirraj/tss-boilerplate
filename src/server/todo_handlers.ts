import { createServerFn } from "@tanstack/react-start";
import type { Todo } from "../core/todo";
import { addTodoInputSchema, todoIdInputSchema } from "../core/todo";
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
  .validator(addTodoInputSchema)
  .handler(async ({ data }): Promise<Todo> => {
    // data is already validated and transformed by Zod
    const [todo, storeError] = await TodoStore.create(data);

    if (storeError) {
      throw new Error(`Failed to create todo: ${storeError.message}`);
    }

    return todo!;
  });

export const toggleTodo = createServerFn({ method: "POST" })
  .validator(todoIdInputSchema)
  .handler(async ({ data }): Promise<Todo> => {
    // data is already validated by Zod
    const [todo, storeError] = await TodoStore.toggle(data);

    if (storeError) {
      throw new Error(`Failed to toggle todo: ${storeError.message}`);
    }

    return todo!;
  });

export const deleteTodo = createServerFn({ method: "POST" })
  .validator(todoIdInputSchema)
  .handler(async ({ data }): Promise<string> => {
    // data is already validated by Zod
    const [deletedId, storeError] = await TodoStore.delete(data);

    if (storeError) {
      throw new Error(`Failed to delete todo: ${storeError.message}`);
    }

    return deletedId!;
  });
