import * as React from "react";

interface TodoFormProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  error?: string;
  isSubmitting: boolean;
}

export const TodoForm: React.FC<TodoFormProps> = ({
  value,
  onChange,
  onSubmit,
  error,
  isSubmitting,
}) => {
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      onSubmit();
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Add a new todo (1-500 characters)..."
          disabled={isSubmitting}
          style={{
            padding: "10px",
            marginRight: "10px",
            border: `1px solid ${error ? "#dc3545" : "#ddd"}`,
            borderRadius: "4px",
            fontSize: "16px",
            width: "300px",
            backgroundColor: isSubmitting ? "#f8f9fa" : "white",
          }}
        />
        <button
          onClick={onSubmit}
          disabled={isSubmitting || !value.trim()}
          style={{
            padding: "10px 20px",
            backgroundColor:
              isSubmitting || !value.trim() ? "#6c757d" : "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor:
              isSubmitting || !value.trim() ? "not-allowed" : "pointer",
            fontSize: "16px",
          }}
        >
          {isSubmitting ? "Adding..." : "Add Todo"}
        </button>
      </div>

      {error && (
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
          {error}
        </div>
      )}

      <div style={{ fontSize: "12px", color: "#6c757d", marginTop: "5px" }}>
        {value.length}/500 characters
      </div>
    </div>
  );
};