import React, { useEffect, useState } from 'react'
import "./App.css"

function App() {
  const [input, setInput] = useState("")
  const [todos, setTodos] = useState(
    JSON.parse(localStorage.getItem("todos")) || []
  )
  const [editIndex, setEditIndex] = useState(null)
  // Save a todo
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])
  // Add a todo
  const Addtodo = () => {
    if (input.trim() === "") {
      alert("Please Enter a todo")
      return
    }
    if (editIndex !== null) {
      let newtodos = [...todos]
      newtodos[editIndex] = input
      setTodos(newtodos)
      setEditIndex(null)
    } else {
      setTodos([...todos, input])
    }
    setInput("")
  }
  // Edit a todo
  const EditTodos = (index) => {
    setInput(todos[index])
    setEditIndex(index)
  }
  // Delete a todo
  const DeleteTodo = (index) => {
    let newtodos = todos.filter((todo, i) => i !== index)
    setTodos(newtodos)
  }
  return (
    <div className="container">

      <div className="todo-box">

        <h1>My Todo List</h1>

        <p>Manage your daily tasks</p>


        <div className="input-box">

          <input
            type="text"
            placeholder="Enter your task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button onClick={Addtodo}>
            {editIndex !== null ? "Update" : "Add"}
          </button>

        </div>


        <div className="todo-list">

          {todos.map((todo, index) => (

            <div className="todo-item" key={index}>

              <span>{todo}</span>

              <div className="actions">

                <button
                  className="edit"
                  onClick={() => EditTodos(index)}
                >
                  Edit
                </button>

                <button
                  className="delete"
                  onClick={() => DeleteTodo(index)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  )
}
export default App
