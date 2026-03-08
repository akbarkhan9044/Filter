"use no memo"
import React,{useMemo} from 'react'

export default function Child({data}) {
 // const sortedByAge = [...data].sort((a,b)=>a.age - b.age);
    const sortedByAge =useMemo(()=>{
        console.log("Sorting expensive list");
    return   [...data].sort((a,b)=>a.age - b.age);
  },[data])

  console.log("Child component");

  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">Users Sorted by Age</h2>
      <div className="space-y-2">
        {sortedByAge.map(user=>(
          <div key={user.id} className="flex items-center gap-4 bg-white shadow rounded-lg p-3">
            <img src={user.image} alt={user.firstName} className="w-10 h-10 rounded-full"/>
            <span className="font-medium">{user.firstName} {user.lastName}</span>
            <span className="text-gray-500">Age: {user.age}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
