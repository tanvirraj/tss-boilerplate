import * as React from "react";
import { useAddTodoMutation } from "../../client/todo_client";
import { validateTodoText } from "../../core/todo";

export const useTodoForm = () => {
  const [text, setText] = React.useState<string>("");
  const [validationError, setValidationError] = React.useState<string>("");

  const addTodoMutation = useAddTodoMutation();

  const clearForm = React.useCallback(() => {
    setText("");
    setValidationError("");
  }, []);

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
    const [validText, error] = validateTodoText(text);

    if (error) {
      setValidationError(error.message);
      return;
    }

    try {
      await addTodoMutation.mutateAsync(validText!);
      clearForm();
    } catch (error) {
      // Error is handled by the mutation
    }
  }, [text, addTodoMutation, clearForm]);

  const error = validationError || addTodoMutation.error?.message;

  return {
    text,
    error,
    isSubmitting: addTodoMutation.isPending,
    handleTextChange,
    handleSubmit,
    clearForm,
  };
};
