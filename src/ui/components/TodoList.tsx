import * as React from "react";
import type { Todo } from "../../core/todo";
import { TodoItem } from "./TodoItem";

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  togglePendingId?: string;
  deletePendingId?: string;
}

export const TodoList: React.FC<TodoListProps> = ({
  todos,
  onToggle,
  onDelete,
  togglePendingId,
  deletePendingId,
}) => {
  if (todos.length === 0) {
    return <p style={{ color: "#666" }}>No todos yet. Add one above!</p>;
  }

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          isToggling={togglePendingId === todo.id}
          isDeleting={deletePendingId === todo.id}
        />
      ))}
    </ul>
  );
};
