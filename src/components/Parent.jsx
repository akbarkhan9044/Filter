import { useCallback, useEffect, useState } from "react"
import Child from "./Child";
import axios from "axios";
export default function Parent() {
  "use no memo";
  const [count,setCount]=useState(0);
  const [data,setData]=useState([]);
  const handleClick=useCallback(()=>{
    console.log("Clicked");


  },[])
      const fetchData=useCallback(async()=>{
      const response=await axios.get('https://fakestoreapi.com/products');
      const res=await response.data;
      setData(res);
      console.log("Child Called");
    },[]);

    useEffect(()=>{
      fetchData();
    },[fetchData])
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <h1 className="text-3xl font-bold text-center text-gray-800">Parent Component</h1>
      <button onClick={()=>{setCount(count+1)}}>Add</button>
      <Child handleClick={handleClick} />
    </div>
  )
}


