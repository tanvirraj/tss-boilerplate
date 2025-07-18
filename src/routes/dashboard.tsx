import * as React from 'react'
import { useRouter, createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { eq } from 'drizzle-orm'
import { db, schema } from '../db'

type Todo = typeof schema.todos.$inferSelect

const getTodos = createServerFn({ method: 'GET' }).handler(async () => {
  return await db.select().from(schema.todos).orderBy(schema.todos.createdAt)
})

const addTodo = createServerFn({ method: 'POST' })
  .validator((text: string) => text)
  .handler(async ({ data }) => {
    const newTodo = {
      id: Date.now().toString(),
      text: data,
      completed: false,
      createdAt: new Date().toISOString()
    }
    await db.insert(schema.todos).values(newTodo)
    return newTodo
  })

const toggleTodo = createServerFn({ method: 'POST' })
  .validator((id: string) => id)
  .handler(async ({ data }) => {
    const todo = await db.select().from(schema.todos).where(eq(schema.todos.id, data)).get()
    if (todo) {
      await db.update(schema.todos)
        .set({ completed: !todo.completed })
        .where(eq(schema.todos.id, data))
    }
    return todo
  })

const deleteTodo = createServerFn({ method: 'POST' })
  .validator((id: string) => id)
  .handler(async ({ data }) => {
    await db.delete(schema.todos).where(eq(schema.todos.id, data))
    return data
  })

export const Route = createFileRoute('/dashboard')({
  component: Dashboard,
  loader: async () => await getTodos(),
})

function Dashboard() {
  const router = useRouter()
  const todos = Route.useLoaderData()
  const [newTodoText, setNewTodoText] = React.useState('')

  const handleAddTodo = async () => {
    if (newTodoText.trim()) {
      await addTodo({ data: newTodoText.trim() })
      setNewTodoText('')
      router.invalidate()
    }
  }

  const handleToggleTodo = async (id: string) => {
    await toggleTodo({ data: id })
    router.invalidate()
  }

  const handleDeleteTodo = async (id: string) => {
    await deleteTodo({ data: id })
    router.invalidate()
  }

  const completedCount = todos.filter(todo => todo.completed).length
  const totalCount = todos.length

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Dashboard - Todo List</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <p>
          Progress: {completedCount} of {totalCount} completed
        </p>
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

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={newTodoText}
          onChange={(e) => setNewTodoText(e.target.value)}
          placeholder="Add a new todo..."
          style={{
            padding: '10px',
            marginRight: '10px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '16px',
            width: '300px'
          }}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              handleAddTodo()
            }
          }}
        />
        <button
          onClick={handleAddTodo}
          style={{
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          Add Todo
        </button>
      </div>

      <div>
        {todos.length === 0 ? (
          <p style={{ color: '#666' }}>No todos yet. Add one above!</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {todos.map((todo) => (
              <li
                key={todo.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '10px',
                  marginBottom: '10px',
                  backgroundColor: '#f9f9f9',
                  borderRadius: '4px',
                  border: '1px solid #eee'
                }}
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleTodo(todo.id)}
                  style={{ marginRight: '10px' }}
                />
                <span
                  style={{
                    flex: 1,
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    color: todo.completed ? '#666' : '#000'
                  }}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => handleDeleteTodo(todo.id)}
                  style={{
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '5px 10px',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div style={{ marginTop: '40px' }}>
        <a
          href="/"
          style={{
            color: '#007bff',
            textDecoration: 'none'
          }}
        >
          ← Back to Counter
        </a>
      </div>
    </div>
  )
}