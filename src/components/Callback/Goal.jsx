import React, { useState } from 'react'
import Input from './Input'
import Output from './Output'

export default function Goal() {
    const [goal,setGoal]=useState([]);
    const handleTodo=(data)=>{
        let min=10000;
        let max=99999
        let newData={
            id:Math.floor(min+Math.random()*(max-min)),
            todo:data
        }
        setGoal((prev)=>[...prev,newData]);
    }
    const deleteGoalById=(id)=>{
        setGoal((prev)=>{
            return prev.filter((item)=>{
                return item.id !==id;
            })
        })
    }

  return (
    <div>
      <Input  handleTodo={handleTodo}/>
      <Output
      goal={goal}
      deleteGoalById={deleteGoalById}
      />
    </div>
  )
}
