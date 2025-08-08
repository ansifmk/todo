import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import React, { useState } from 'react'

function App() {
  const [todos, setTodos] = useState([]);
  const [todotext, setTodoText] = useState('');

  const handelInputChange = (event) => {
    setTodoText(event.target.value);
  }

  const addTodo = () => {
    if (todotext.trim() === "") return; 
    const todoItem = {
      todo_text: todotext,
      completed: false
    }
    setTodos([...todos, todoItem]);
    setTodoText('');
  }

  const completeTodo = (index) => {
    const todosCopy = [...todos];
    todosCopy[index].completed = true; 
    setTodos(todosCopy);
  }
const deleteTodo=(index)=>{
  const todosCopy=[...todos];
  todosCopy.splice(index,1);
  setTodos(todosCopy);
}
 



  return (
    <div className='container'>
      <h1>Todo App</h1>

   <div className='todo-input'>
   <input
     type='text'
         className='todo-input-text'
       placeholder='Enter todo text...'
          value={todotext}
          onChange={handelInputChange}
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul>
    {todos.map((todo, index) => (
     <li className={todo.completed ? "completed" : ""} key={index}>
        <span>{todo.todo_text}</span>
       <button className='complete-button' onClick={() => completeTodo(index)} >Complete  </button>
            <button className='delete-button' onClick={() => deleteTodo(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App;

