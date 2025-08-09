import * as React from "react";

interface LoadingStateProps {
  message?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({ 
  message = "Loading..." 
}) => {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <p>{message}</p>
    </div>
  );
};