import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { 
  useTodosQuery, 
  useAddTodoMutation, 
  useToggleTodoMutation, 
  useDeleteTodoMutation 
} from "../lib/todo-client";
import { validateTodoText } from "../lib/todo";
import { ErrorState } from "../components/ErrorState";
import { LoadingState } from "../components/LoadingState";
import { ProgressBar } from "../components/ProgressBar";
import { TodoForm } from "../components/TodoForm";
import { TodoList } from "../components/TodoList";

export const Route = createFileRoute("/")({
  component: TodoApp,
});

function TodoApp() {
  const { data: todos = [], isLoading, error } = useTodosQuery();
  
  // Form state (inlined from useTodoForm)
  const [text, setText] = React.useState<string>("");
  const [validationError, setValidationError] = React.useState<string>("");
  const addTodoMutation = useAddTodoMutation();
  
  // Action mutations (inlined from useTodoActions)
  const toggleTodoMutation = useToggleTodoMutation();
  const deleteTodoMutation = useDeleteTodoMutation();

  const handleTextChange = React.useCallback(
    (newText: string) => {
      setText(newText);
      if (validationError) {
        setValidationError("");
      }
    },
    [validationError]
  );

  const handleSubmit = React.useCallback(async () => {
    const [validText, validationErr] = validateTodoText(text);

    if (validationErr) {
      setValidationError(validationErr.message);
      return;
    }

    try {
      await addTodoMutation.mutateAsync(validText!);
      setText("");
      setValidationError("");
    } catch (error) {
      // Error is handled by the mutation
    }
  }, [text, addTodoMutation]);

  const handleToggle = React.useCallback(
    (id: string) => toggleTodoMutation.mutate(id),
    [toggleTodoMutation]
  );

  const handleDelete = React.useCallback(
    (id: string) => deleteTodoMutation.mutate(id),
    [deleteTodoMutation]
  );

  if (isLoading) {
    return <LoadingState message="Loading todos..." />;
  }

  if (error) {
    return <ErrorState message={`loading todos: ${error.message}`} />;
  }

  const completedCount = todos.filter((todo) => todo.completed).length;
  const totalCount = todos.length;
  const formError = validationError || addTodoMutation.error?.message;

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h1>Todo App</h1>

      <ProgressBar completed={completedCount} total={totalCount} />

      <TodoForm
        value={text}
        onChange={handleTextChange}
        onSubmit={handleSubmit}
        error={formError}
        isSubmitting={addTodoMutation.isPending}
      />

      <TodoList
        todos={todos}
        onToggle={handleToggle}
        onDelete={handleDelete}
        togglePendingId={toggleTodoMutation.variables}
        deletePendingId={deleteTodoMutation.variables}
      />
    </div>
  );
}
