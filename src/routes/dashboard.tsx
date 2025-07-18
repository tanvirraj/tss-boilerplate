import { createFileRoute, useRouter } from "@tanstack/react-router";
import * as React from "react";
import { z } from "zod";
import {
  addTodoInputSchema,
  type AddTodoInput,
  type Todo,
  type TodosListOutput,
} from "../lib/schemas";
import { addTodo, deleteTodo, getTodos, toggleTodo } from "../lib/todos";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
  loader: async () => await getTodos(),
});

function Dashboard() {
  const router = useRouter();
  const todos: TodosListOutput = Route.useLoaderData();
  const [newTodoText, setNewTodoText] = React.useState<string>("");
  const [validationError, setValidationError] = React.useState<string | null>(
    null
  );
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false);

  const validateTodoInput = (
    input: string
  ): { success: boolean; data?: AddTodoInput; error?: string } => {
    try {
      const validatedData = addTodoInputSchema.parse(input);
      return { success: true, data: validatedData };
    } catch (error) {
      if (error instanceof z.ZodError) {
        return {
          success: false,
          error: error.errors.map((e) => e.message).join(", "),
        };
      }
      return { success: false, error: "Invalid input" };
    }
  };

  const handleAddTodo = async (): Promise<void> => {
    // Clear previous errors
    setValidationError(null);

    // Client-side validation
    const validation = validateTodoInput(newTodoText);
    if (!validation.success) {
      setValidationError(validation.error || "Invalid input");
      return;
    }

    setIsSubmitting(true);

    try {
      await addTodo({ data: validation.data! });
      setNewTodoText("");
      router.invalidate();
    } catch (error) {
      console.error("Failed to add todo:", error);
      setValidationError(
        error instanceof Error ? error.message : "Failed to add todo"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleTodo = async (id: string): Promise<void> => {
    try {
      await toggleTodo({ data: id });
      router.invalidate();
    } catch (error) {
      console.error("Failed to toggle todo:", error);
    }
  };

  const handleDeleteTodo = async (id: string): Promise<void> => {
    try {
      await deleteTodo({ data: id });
      router.invalidate();
    } catch (error) {
      console.error("Failed to delete todo:", error);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const value = e.target.value;
    setNewTodoText(value);

    // Clear validation error when user starts typing
    if (validationError) {
      setValidationError(null);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === "Enter") {
      handleAddTodo();
    }
  };

  const completedCount: number = todos.filter(
    (todo: Todo) => todo.completed
  ).length;
  const totalCount: number = todos.length;

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h1>Dashboard - Todo List</h1>

      <div style={{ marginBottom: "20px" }}>
        <p>
          Progress: {completedCount} of {totalCount} completed
        </p>
        <div
          style={{
            background: "#f0f0f0",
            height: "10px",
            borderRadius: "5px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              background: "#4CAF50",
              height: "100%",
              width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%`,
              transition: "width 0.3s ease",
            }}
          />
        </div>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <div style={{ marginBottom: "10px" }}>
          <input
            type="text"
            value={newTodoText}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder="Add a new todo (1-500 characters)..."
            disabled={isSubmitting}
            style={{
              padding: "10px",
              marginRight: "10px",
              border: `1px solid ${validationError ? "#dc3545" : "#ddd"}`,
              borderRadius: "4px",
              fontSize: "16px",
              width: "300px",
              backgroundColor: isSubmitting ? "#f8f9fa" : "white",
            }}
          />
          <button
            onClick={handleAddTodo}
            disabled={isSubmitting || !newTodoText.trim()}
            style={{
              padding: "10px 20px",
              backgroundColor:
                isSubmitting || !newTodoText.trim() ? "#6c757d" : "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor:
                isSubmitting || !newTodoText.trim() ? "not-allowed" : "pointer",
              fontSize: "16px",
            }}
          >
            {isSubmitting ? "Adding..." : "Add Todo"}
          </button>
        </div>

        {validationError && (
          <div
            style={{
              color: "#dc3545",
              fontSize: "14px",
              marginTop: "5px",
              padding: "8px",
              backgroundColor: "#f8d7da",
              border: "1px solid #f5c6cb",
              borderRadius: "4px",
            }}
          >
            {validationError}
          </div>
        )}

        <div style={{ fontSize: "12px", color: "#6c757d", marginTop: "5px" }}>
          {newTodoText.length}/500 characters
        </div>
      </div>

      <div>
        {todos.length === 0 ? (
          <p style={{ color: "#666" }}>No todos yet. Add one above!</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {todos.map((todo: Todo) => (
              <li
                key={todo.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "10px",
                  marginBottom: "10px",
                  backgroundColor: "#f9f9f9",
                  borderRadius: "4px",
                  border: "1px solid #eee",
                }}
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleTodo(todo.id)}
                  style={{ marginRight: "10px" }}
                />
                <span
                  style={{
                    flex: 1,
                    textDecoration: todo.completed ? "line-through" : "none",
                    color: todo.completed ? "#666" : "#000",
                  }}
                >
                  {todo.text}
                </span>
                <small
                  style={{
                    color: "#6c757d",
                    marginRight: "10px",
                    fontSize: "12px",
                  }}
                >
                  {new Date(todo.createdAt).toLocaleDateString()}
                </small>
                <button
                  onClick={() => handleDeleteTodo(todo.id)}
                  style={{
                    backgroundColor: "#dc3545",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    padding: "5px 10px",
                    cursor: "pointer",
                    fontSize: "12px",
                  }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div style={{ marginTop: "40px" }}>
        <a
          href="/"
          style={{
            color: "#007bff",
            textDecoration: "none",
          }}
        >
          ← Back to Counter
        </a>
      </div>
    </div>
  );
}
