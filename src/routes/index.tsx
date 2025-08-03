import { createFileRoute } from "@tanstack/react-router";
import { useTodosQuery } from "../client/todo_client";
import { ErrorState } from "../ui/components/ErrorState";
import { LoadingState } from "../ui/components/LoadingState";
import { ProgressBar } from "../ui/components/ProgressBar";
import { TodoForm } from "../ui/components/TodoForm";
import { TodoList } from "../ui/components/TodoList";
import { useTodoActions } from "../ui/hooks/useTodoActions";
import { useTodoForm } from "../ui/hooks/useTodoForm";

export const Route = createFileRoute("/")({
  component: TodoApp,
});

function TodoApp() {
  const { data: todos = [], isLoading, error } = useTodosQuery();
  const todoForm = useTodoForm();
  const todoActions = useTodoActions();

  if (isLoading) {
    return <LoadingState message="Loading todos..." />;
  }

  if (error) {
    return <ErrorState message={`loading todos: ${error.message}`} />;
  }

  const completedCount = todos.filter((todo) => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h1>Todo App</h1>

      <ProgressBar completed={completedCount} total={totalCount} />

      <TodoForm
        value={todoForm.text}
        onChange={todoForm.handleTextChange}
        onSubmit={todoForm.handleSubmit}
        error={todoForm.error}
        isSubmitting={todoForm.isSubmitting}
      />

      <TodoList
        todos={todos}
        onToggle={todoActions.handleToggle}
        onDelete={todoActions.handleDelete}
        togglePendingId={todoActions.togglePendingId}
        deletePendingId={todoActions.deletePendingId}
      />
    </div>
  );
}
