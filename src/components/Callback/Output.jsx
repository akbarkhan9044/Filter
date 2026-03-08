import React from 'react'

export default function Output({goal,deleteGoalById}) {
  const handleTodo=(id)=>{
deleteGoalById(id)
  }
    return (
    <div>
      {goal && goal.map((item)=>(
        <div>
            <h1>{item.todo}</h1>
            <button onClick={()=>{handleTodo(item.id)}} className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition-colors">Delete</button>
        </div>
      ))}
    </div>
  )
}
