import * as React from "react";
import {
  useDeleteTodoMutation,
  useToggleTodoMutation,
} from "../../client/todo_client";

export const useTodoActions = () => {
  const toggleTodoMutation = useToggleTodoMutation();
  const deleteTodoMutation = useDeleteTodoMutation();

  const handleToggle = React.useCallback(
    async (id: string) => {
      try {
        await toggleTodoMutation.mutateAsync(id);
      } catch (error) {
        // Error is handled by the mutation
      }
    },
    [toggleTodoMutation]
  );

  const handleDelete = React.useCallback(
    async (id: string) => {
      try {
        await deleteTodoMutation.mutateAsync(id);
      } catch (error) {
        // Error is handled by the mutation
      }
    },
    [deleteTodoMutation]
  );

  return {
    handleToggle,
    handleDelete,
    togglePendingId: toggleTodoMutation.variables,
    deletePendingId: deleteTodoMutation.variables,
  };
};
