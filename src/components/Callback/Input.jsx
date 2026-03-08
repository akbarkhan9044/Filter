import React, { useState } from 'react'

export default function Input({handleTodo}) {
    const [todo,setTodo]=useState("");
    const handleClick=(e)=>{
        e.preventDefault();
        handleTodo(todo);
        setTodo("");
    }
  return (
    <div>
      <input
      type="text"
      value={todo}
      onChange={(e)=>{setTodo(e.target.value)}}
      className="border border-gray-300 rounded-md px-3 py-2 mr-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      placeholder="Enter your goal"
      />
      <button onClick={handleClick} className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors">Add Goal</button>
    </div>
  )
}
