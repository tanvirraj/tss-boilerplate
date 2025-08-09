import * as React from "react";

interface ProgressBarProps {
  completed: number;
  total: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ completed, total }) => {
  const percentage = total > 0 ? (completed / total) * 100 : 0;

  return (
    <div style={{ marginBottom: "20px" }}>
      <p>Progress: {completed} of {total} completed</p>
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
            width: `${percentage}%`,
            transition: "width 0.3s ease",
          }}
        />
      </div>
    </div>
  );
};