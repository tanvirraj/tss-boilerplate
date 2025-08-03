import * as React from "react";
import type { Todo } from "../../core/todo";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  isToggling: boolean;
  isDeleting: boolean;
}

export const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onToggle,
  onDelete,
  isToggling,
  isDeleting,
}) => {
  return (
    <li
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
        onChange={() => onToggle(todo.id)}
        disabled={isToggling}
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
        onClick={() => onDelete(todo.id)}
        disabled={isDeleting}
        style={{
          backgroundColor: "#dc3545",
          color: "white",
          border: "none",
          borderRadius: "4px",
          padding: "5px 10px",
          cursor: isDeleting ? "not-allowed" : "pointer",
          fontSize: "12px",
        }}
      >
        {isDeleting ? "..." : "Delete"}
      </button>
    </li>
  );
};
