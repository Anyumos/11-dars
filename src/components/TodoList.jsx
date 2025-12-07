import React, { useState, useEffect } from 'react'
import './TodoList.css'

function TodoList({ user }) {
  const [todos, setTodos] = useState([])
  const [newTodo, setNewTodo] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')

  // GET - Load todos from localStorage
  useEffect(() => {
    const savedTodos = localStorage.getItem(`todos_${user.email}`)
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos))
    }
  }, [user.email])

  // Save todos to localStorage whenever they change
  useEffect(() => {
    if (todos.length > 0 || localStorage.getItem(`todos_${user.email}`)) {
      localStorage.setItem(`todos_${user.email}`, JSON.stringify(todos))
    }
  }, [todos, user.email])

  // POST - Add new todo
  const handleAddTodo = (e) => {
    e.preventDefault()
    if (newTodo.trim()) {
      const todo = {
        id: Date.now(),
        text: newTodo.trim(),
        completed: false,
        createdAt: new Date().toISOString(),
        userName: user.name // Include user's name in todo
      }
      setTodos([...todos, todo])
      setNewTodo('')
    }
  }

  // UPDATE - Toggle completion status
  const handleToggleComplete = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  // UPDATE - Start editing
  const handleStartEdit = (id, text) => {
    setEditingId(id)
    setEditText(text)
  }

  // UPDATE - Save edit
  const handleSaveEdit = (id) => {
    if (editText.trim()) {
      setTodos(todos.map(todo =>
        todo.id === id ? { ...todo, text: editText.trim() } : todo
      ))
      setEditingId(null)
      setEditText('')
    }
  }

  // UPDATE - Cancel edit
  const handleCancelEdit = () => {
    setEditingId(null)
    setEditText('')
  }

  // DELETE - Remove todo
  const handleDeleteTodo = (id) => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      setTodos(todos.filter(todo => todo.id !== id))
    }
  }

  return (
    <div className="todo-list-container">
      <div className="user-info">
        <p className="user-badge">Todos for: <strong>{user.name}</strong></p>
      </div>

      <form onSubmit={handleAddTodo} className="todo-form">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a new todo..."
          className="todo-input"
        />
        <button type="submit" className="add-btn">
          Add Todo
        </button>
      </form>

      <div className="todos-container">
        {todos.length === 0 ? (
          <div className="empty-state">
            <p>No todos yet. Add one above to get started!</p>
          </div>
        ) : (
          <ul className="todo-list">
            {todos.map(todo => (
              <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                {editingId === todo.id ? (
                  <div className="edit-mode">
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="edit-input"
                      autoFocus
                    />
                    <div className="edit-actions">
                      <button
                        onClick={() => handleSaveEdit(todo.id)}
                        className="save-btn"
                      >
                        Save
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="cancel-btn"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="todo-content">
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => handleToggleComplete(todo.id)}
                        className="todo-checkbox"
                      />
                      <span className="todo-text">{todo.text}</span>
                      <span className="todo-user">by {todo.userName}</span>
                    </div>
                    <div className="todo-actions">
                      <button
                        onClick={() => handleStartEdit(todo.id, todo.text)}
                        className="edit-btn"
                        disabled={todo.completed}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteTodo(todo.id)}
                        className="delete-btn"
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      {todos.length > 0 && (
        <div className="todo-stats">
          <p>
            Total: {todos.length} | 
            Completed: {todos.filter(t => t.completed).length} | 
            Pending: {todos.filter(t => !t.completed).length}
          </p>
        </div>
      )}
    </div>
  )
}

export default TodoList

