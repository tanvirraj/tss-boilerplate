import { createFileRoute } from "@tanstack/react-router";
import * as React from "react";
import {
  addTodoInputSchema,
  type Todo,
} from "../lib/schemas";
import {
  useTodos,
  useAddTodo,
  useToggleTodo,
  useDeleteTodo,
} from "../lib/hooks/useQueries";
import { useFormValidation } from "../lib/hooks/useFormValidation";
// Import server functions to ensure they're registered
import {
  getTodos,
  addTodo,
  toggleTodo,
  deleteTodo,
} from "../lib/todos";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  // React Query hooks
  const { data: todos = [], isLoading, error } = useTodos();
  
  // Mutations
  const addTodoMutation = useAddTodo();
  const toggleTodoMutation = useToggleTodo();
  const deleteTodoMutation = useDeleteTodo();
  
  // Form state
  const [newTodoText, setNewTodoText] = React.useState<string>("");
  
  // Form validation
  const todoValidation = useFormValidation(addTodoInputSchema);

  // Handlers
  const handleAddTodo = React.useCallback(async (): Promise<void> => {
    const validation = todoValidation.validate(newTodoText);
    if (!validation.success) return;

    try {
      await addTodoMutation.mutateAsync(validation.data!);
      setNewTodoText("");
      todoValidation.clearError();
    } catch (error) {
      // Error is handled by the mutation
    }
  }, [newTodoText, todoValidation, addTodoMutation]);

  const handleToggleTodo = React.useCallback(async (id: string): Promise<void> => {
    try {
      await toggleTodoMutation.mutateAsync(id);
    } catch (error) {
      // Error is handled by the mutation
    }
  }, [toggleTodoMutation]);

  const handleDeleteTodo = React.useCallback(async (id: string): Promise<void> => {
    try {
      await deleteTodoMutation.mutateAsync(id);
    } catch (error) {
      // Error is handled by the mutation
    }
  }, [deleteTodoMutation]);

  const handleInputChange = React.useCallback((e: React.ChangeEvent<HTMLInputElement>): void => {
    const value = e.target.value;
    setNewTodoText(value);

    // Clear validation error when user starts typing
    if (todoValidation.hasError) {
      todoValidation.clearError();
    }
  }, [todoValidation]);

  const handleKeyPress = React.useCallback((e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === "Enter") {
      handleAddTodo();
    }
  }, [handleAddTodo]);

  // Computed values
  const completedCount: number = todos.filter(
    (todo: Todo) => todo.completed
  ).length;
  const totalCount: number = todos.length;
  
  // Loading states
  const isAddingTodo = addTodoMutation.isPending;
  
  // Error states
  const todoError = todoValidation.error || addTodoMutation.error?.message;
  
  // Handle loading state
  if (isLoading) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <p>Loading todos...</p>
      </div>
    );
  }
  
  // Handle error state
  if (error) {
    return (
      <div style={{ padding: '20px', textAlign: 'center', color: '#dc3545' }}>
        <p>Error loading todos: {error.message}</p>
      </div>
    );
  }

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
            disabled={isAddingTodo}
            style={{
              padding: "10px",
              marginRight: "10px",
              border: `1px solid ${todoError ? "#dc3545" : "#ddd"}`,
              borderRadius: "4px",
              fontSize: "16px",
              width: "300px",
              backgroundColor: isAddingTodo ? "#f8f9fa" : "white",
            }}
          />
          <button
            onClick={handleAddTodo}
            disabled={isAddingTodo || !newTodoText.trim()}
            style={{
              padding: "10px 20px",
              backgroundColor:
                isAddingTodo || !newTodoText.trim() ? "#6c757d" : "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor:
                isAddingTodo || !newTodoText.trim() ? "not-allowed" : "pointer",
              fontSize: "16px",
            }}
          >
            {isAddingTodo ? "Adding..." : "Add Todo"}
          </button>
        </div>

        {todoError && (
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
            {todoError}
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
                  disabled={toggleTodoMutation.isPending}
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
                  disabled={deleteTodoMutation.isPending}
                  style={{
                    backgroundColor: "#dc3545",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    padding: "5px 10px",
                    cursor: deleteTodoMutation.isPending ? "not-allowed" : "pointer",
                    fontSize: "12px",
                  }}
                >
                  {deleteTodoMutation.isPending ? '...' : 'Delete'}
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
