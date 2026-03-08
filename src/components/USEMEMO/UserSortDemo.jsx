"use no memo"
import React, { useEffect, useState } from 'react'
import Child from './Child';

export default function UserSortDemo() {
    const [data,setData]=useState([]);
    const [count,setCount]=useState(0);
    const fetchData=async()=>{
      fetch('https://dummyjson.com/users')
      .then(res => res.json())
      .then(result=>setData(result.users));
    }
    useEffect(()=>{
        fetchData();
    },[])
  return (
    <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">User Sort Demo (useMemo)</h1>
        <button onClick={()=>setCount(count+1)} className="bg-indigo-600 text-white px-4 py-2 rounded mb-4">
          Count: {count}
        </button>
        <Child data={data}/>
    </div>
  )
}
