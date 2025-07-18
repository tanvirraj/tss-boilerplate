import { createFileRoute, useRouter } from "@tanstack/react-router";
import * as React from "react";
import { z } from "zod";
import {
  addTodoInputSchema,
  addProjectInputSchema,
  type AddTodoInput,
  type AddProjectInput,
  type Project,
  type Todo,
  type ProjectsListOutput,
  type TodosListOutput,
} from "../lib/schemas";
import { 
  addTodo, 
  deleteTodo, 
  getTodosForProject, 
  toggleTodo 
} from "../lib/todos";
import { 
  getProjects, 
  addProject, 
  deleteProject 
} from "../lib/projects";

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
  loader: async () => {
    const projects = await getProjects();
    const defaultProject = projects.find(p => p.id === 'default');
    const selectedProjectId = defaultProject?.id || projects[0]?.id || 'default';
    const todos = await getTodosForProject({ data: selectedProjectId });
    
    return { projects, todos, selectedProjectId };
  },
});

function ProjectsPage() {
  const router = useRouter();
  const { projects: initialProjects, todos: initialTodos, selectedProjectId: initialSelectedProjectId } = Route.useLoaderData();
  
  const [projects, setProjects] = React.useState<ProjectsListOutput>(initialProjects);
  const [todos, setTodos] = React.useState<TodosListOutput>(initialTodos);
  const [selectedProjectId, setSelectedProjectId] = React.useState<string>(initialSelectedProjectId);
  const [newTodoText, setNewTodoText] = React.useState<string>("");
  const [newProjectName, setNewProjectName] = React.useState<string>("");
  const [todoValidationError, setTodoValidationError] = React.useState<string | null>(null);
  const [projectValidationError, setProjectValidationError] = React.useState<string | null>(null);
  const [isSubmittingTodo, setIsSubmittingTodo] = React.useState<boolean>(false);
  const [isSubmittingProject, setIsSubmittingProject] = React.useState<boolean>(false);
  const [showAddProject, setShowAddProject] = React.useState<boolean>(false);

  const selectedProject = projects.find(p => p.id === selectedProjectId);

  const validateTodoInput = (input: string): { success: boolean; data?: AddTodoInput; error?: string } => {
    try {
      const validatedData = addTodoInputSchema.parse({ text: input, projectId: selectedProjectId });
      return { success: true, data: validatedData };
    } catch (error) {
      if (error instanceof z.ZodError) {
        return { 
          success: false, 
          error: error.errors.map(e => e.message).join(', ') 
        };
      }
      return { success: false, error: 'Invalid input' };
    }
  };

  const validateProjectInput = (input: string): { success: boolean; data?: AddProjectInput; error?: string } => {
    try {
      const validatedData = addProjectInputSchema.parse(input);
      return { success: true, data: validatedData };
    } catch (error) {
      if (error instanceof z.ZodError) {
        return { 
          success: false, 
          error: error.errors.map(e => e.message).join(', ') 
        };
      }
      return { success: false, error: 'Invalid input' };
    }
  };

  const handleProjectSelect = async (projectId: string) => {
    setSelectedProjectId(projectId);
    try {
      const projectTodos = await getTodosForProject({ data: projectId });
      setTodos(projectTodos);
    } catch (error) {
      console.error('Failed to load project todos:', error);
    }
  };

  const handleAddTodo = async (): Promise<void> => {
    setTodoValidationError(null);
    
    const validation = validateTodoInput(newTodoText);
    if (!validation.success) {
      setTodoValidationError(validation.error || 'Invalid input');
      return;
    }

    setIsSubmittingTodo(true);
    
    try {
      const newTodo = await addTodo({ data: validation.data! });
      setTodos(prev => [...prev, newTodo]);
      setNewTodoText("");
    } catch (error) {
      console.error('Failed to add todo:', error);
      setTodoValidationError(error instanceof Error ? error.message : 'Failed to add todo');
    } finally {
      setIsSubmittingTodo(false);
    }
  };

  const handleAddProject = async (): Promise<void> => {
    setProjectValidationError(null);
    
    const validation = validateProjectInput(newProjectName);
    if (!validation.success) {
      setProjectValidationError(validation.error || 'Invalid input');
      return;
    }

    setIsSubmittingProject(true);
    
    try {
      const newProject = await addProject({ data: validation.data! });
      setProjects(prev => [...prev, newProject]);
      setNewProjectName("");
      setShowAddProject(false);
      setSelectedProjectId(newProject.id);
      setTodos([]); // New project has no todos
    } catch (error) {
      console.error('Failed to add project:', error);
      setProjectValidationError(error instanceof Error ? error.message : 'Failed to add project');
    } finally {
      setIsSubmittingProject(false);
    }
  };

  const handleDeleteProject = async (projectId: string): Promise<void> => {
    if (projectId === 'default') {
      alert('Cannot delete the default project');
      return;
    }

    if (confirm('Are you sure you want to delete this project? All todos will be moved to the default project.')) {
      try {
        await deleteProject({ data: projectId });
        setProjects(prev => prev.filter(p => p.id !== projectId));
        
        // Switch to default project
        const defaultProject = projects.find(p => p.id === 'default');
        if (defaultProject) {
          await handleProjectSelect(defaultProject.id);
        }
      } catch (error) {
        console.error('Failed to delete project:', error);
        alert('Failed to delete project');
      }
    }
  };

  const handleToggleTodo = async (id: string): Promise<void> => {
    try {
      const updatedTodo = await toggleTodo({ data: id });
      setTodos(prev => prev.map(todo => todo.id === id ? updatedTodo : todo));
    } catch (error) {
      console.error('Failed to toggle todo:', error);
    }
  };

  const handleDeleteTodo = async (id: string): Promise<void> => {
    try {
      await deleteTodo({ data: id });
      setTodos(prev => prev.filter(todo => todo.id !== id));
    } catch (error) {
      console.error('Failed to delete todo:', error);
    }
  };

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <div style={{ 
        width: '300px', 
        backgroundColor: '#f8f9fa', 
        borderRight: '1px solid #dee2e6',
        padding: '20px'
      }}>
        <h2 style={{ marginBottom: '20px', color: '#495057' }}>Projects</h2>
        
        {/* Add Project Button */}
        <button
          onClick={() => setShowAddProject(!showAddProject)}
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            marginBottom: '20px'
          }}
        >
          + Add Project
        </button>

        {/* Add Project Form */}
        {showAddProject && (
          <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: 'white', borderRadius: '4px', border: '1px solid #dee2e6' }}>
            <input
              type="text"
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              placeholder="Project name (1-100 characters)..."
              style={{
                width: '100%',
                padding: '8px',
                border: `1px solid ${projectValidationError ? '#dc3545' : '#ddd'}`,
                borderRadius: '4px',
                fontSize: '14px',
                marginBottom: '10px'
              }}
            />
            {projectValidationError && (
              <div style={{ color: '#dc3545', fontSize: '12px', marginBottom: '10px' }}>
                {projectValidationError}
              </div>
            )}
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={handleAddProject}
                disabled={isSubmittingProject || !newProjectName.trim()}
                style={{
                  flex: 1,
                  padding: '8px',
                  backgroundColor: isSubmittingProject || !newProjectName.trim() ? '#6c757d' : '#007bff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: isSubmittingProject || !newProjectName.trim() ? 'not-allowed' : 'pointer',
                  fontSize: '12px'
                }}
              >
                {isSubmittingProject ? 'Adding...' : 'Add'}
              </button>
              <button
                onClick={() => setShowAddProject(false)}
                style={{
                  flex: 1,
                  padding: '8px',
                  backgroundColor: '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Projects List */}
        <div style={{ marginBottom: '20px' }}>
          {projects.map((project: Project) => (
            <div
              key={project.id}
              style={{
                padding: '12px',
                marginBottom: '8px',
                backgroundColor: selectedProjectId === project.id ? '#007bff' : 'white',
                color: selectedProjectId === project.id ? 'white' : '#495057',
                borderRadius: '4px',
                border: '1px solid #dee2e6',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
              onClick={() => handleProjectSelect(project.id)}
            >
              <span style={{ fontWeight: selectedProjectId === project.id ? '600' : '400' }}>
                {project.name}
              </span>
              {project.id !== 'default' && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteProject(project.id);
                  }}
                  style={{
                    backgroundColor: 'transparent',
                    border: 'none',
                    color: selectedProjectId === project.id ? 'white' : '#dc3545',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Back to Counter */}
        <div style={{ marginTop: '40px', paddingTop: '20px', borderTop: '1px solid #dee2e6' }}>
          <a
            href="/"
            style={{
              color: '#007bff',
              textDecoration: 'none',
              fontSize: '14px'
            }}
          >
            ← Back to Counter
          </a>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '20px' }}>
        <h1>{selectedProject?.name || 'Project'} - Todo List</h1>
        
        {/* Progress Bar */}
        <div style={{ marginBottom: '20px' }}>
          <p>Progress: {completedCount} of {totalCount} completed</p>
          <div style={{ 
            background: '#f0f0f0', 
            height: '10px', 
            borderRadius: '5px',
            overflow: 'hidden'
          }}>
            <div style={{
              background: '#4CAF50',
              height: '100%',
              width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%`,
              transition: 'width 0.3s ease'
            }} />
          </div>
        </div>

        {/* Add Todo Form */}
        <div style={{ marginBottom: '30px' }}>
          <div style={{ marginBottom: '10px' }}>
            <input
              type="text"
              value={newTodoText}
              onChange={(e) => {
                setNewTodoText(e.target.value);
                if (todoValidationError) setTodoValidationError(null);
              }}
              onKeyPress={(e) => {
                if (e.key === "Enter") handleAddTodo();
              }}
              placeholder="Add a new todo (1-500 characters)..."
              disabled={isSubmittingTodo}
              style={{
                padding: "10px",
                marginRight: "10px",
                border: `1px solid ${todoValidationError ? '#dc3545' : '#ddd'}`,
                borderRadius: "4px",
                fontSize: "16px",
                width: "400px",
                backgroundColor: isSubmittingTodo ? '#f8f9fa' : 'white',
              }}
            />
            <button
              onClick={handleAddTodo}
              disabled={isSubmittingTodo || !newTodoText.trim()}
              style={{
                padding: "10px 20px",
                backgroundColor: isSubmittingTodo || !newTodoText.trim() ? '#6c757d' : '#007bff',
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: isSubmittingTodo || !newTodoText.trim() ? 'not-allowed' : 'pointer',
                fontSize: "16px",
              }}
            >
              {isSubmittingTodo ? 'Adding...' : 'Add Todo'}
            </button>
          </div>
          
          {todoValidationError && (
            <div style={{ 
              color: '#dc3545', 
              fontSize: '14px', 
              marginTop: '5px',
              padding: '8px',
              backgroundColor: '#f8d7da',
              border: '1px solid #f5c6cb',
              borderRadius: '4px'
            }}>
              {todoValidationError}
            </div>
          )}
          
          <div style={{ fontSize: '12px', color: '#6c757d', marginTop: '5px' }}>
            {newTodoText.length}/500 characters
          </div>
        </div>

        {/* Todos List */}
        <div>
          {todos.length === 0 ? (
            <p style={{ color: "#666" }}>No todos yet. Add one above!</p>
          ) : (
            <ul style={{ listStyle: "none", padding: 0 }}>
              {todos.map((todo: Todo) => (
                <li
                  key={todo.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "15px",
                    marginBottom: "10px",
                    backgroundColor: "#f9f9f9",
                    borderRadius: "4px",
                    border: "1px solid #eee",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => handleToggleTodo(todo.id)}
                    style={{ marginRight: "15px" }}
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
                  <small style={{ 
                    color: '#6c757d', 
                    marginRight: '15px',
                    fontSize: '12px'
                  }}>
                    {new Date(todo.createdAt).toLocaleDateString()}
                  </small>
                  <button
                    onClick={() => handleDeleteTodo(todo.id)}
                    style={{
                      backgroundColor: "#dc3545",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      padding: "5px 10px",
                      cursor: "pointer",
                      fontSize: "12px",
                    }}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}