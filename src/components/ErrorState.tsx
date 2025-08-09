import * as React from "react";

interface ErrorStateProps {
  message: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message }) => {
  return (
    <div style={{ padding: "20px", textAlign: "center", color: "#dc3545" }}>
      <p>Error: {message}</p>
    </div>
  );
};
