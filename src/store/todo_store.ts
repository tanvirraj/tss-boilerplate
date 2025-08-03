import { eq } from "drizzle-orm";
import type { NewTodo, Todo, TodoResult } from "../core/todo";
import { db } from "../db";
import { todos } from "../db/schema";

export const TodoStore = {
  async getAll(): Promise<TodoResult<Todo[]>> {
    try {
      const allTodos = await db.select().from(todos).orderBy(todos.createdAt);
      return [allTodos, null];
    } catch (error) {
      return [
        null,
        {
          code: "STORAGE_ERROR",
          message: "Failed to fetch todos from database",
        },
      ];
    }
  },

  async create(text: string): Promise<TodoResult<Todo>> {
    try {
      const newTodo: NewTodo = {
        id: Date.now().toString(),
        text: text,
        completed: false,
        createdAt: new Date().toISOString(),
      };

      await db.insert(todos).values(newTodo);
      return [newTodo as Todo, null];
    } catch (error) {
      return [
        null,
        { code: "STORAGE_ERROR", message: "Failed to create todo in database" },
      ];
    }
  },

  async getById(id: string): Promise<TodoResult<Todo>> {
    try {
      const todo = await db.select().from(todos).where(eq(todos.id, id)).get();

      if (!todo) {
        return [null, { code: "NOT_FOUND", message: "Todo not found" }];
      }

      return [todo, null];
    } catch (error) {
      return [
        null,
        {
          code: "STORAGE_ERROR",
          message: "Failed to fetch todo from database",
        },
      ];
    }
  },

  async toggle(id: string): Promise<TodoResult<Todo>> {
    try {
      const [existingTodo, error] = await this.getById(id);
      if (error) {
        return [null, error];
      }

      const updatedTodo = {
        ...existingTodo!,
        completed: !existingTodo!.completed,
      };

      await db
        .update(todos)
        .set({ completed: updatedTodo.completed })
        .where(eq(todos.id, id));

      return [updatedTodo, null];
    } catch (error) {
      return [
        null,
        { code: "STORAGE_ERROR", message: "Failed to toggle todo in database" },
      ];
    }
  },

  async delete(id: string): Promise<TodoResult<string>> {
    try {
      await db.delete(todos).where(eq(todos.id, id));

      return [id, null];
    } catch (error) {
      return [
        null,
        {
          code: "STORAGE_ERROR",
          message: "Failed to delete todo from database",
        },
      ];
    }
  },
};
