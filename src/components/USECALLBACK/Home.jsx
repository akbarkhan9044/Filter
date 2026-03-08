import { useCallback, useState } from 'react'
import Child from './Child';

export default function HomeCall() {
  "use no memo";
  const [count,setCount]=useState(0);
  console.log("App rendered");
  const handleClick=useCallback(()=>{
    console.log("Clicked is done.");
  },[]);
  return (
    <div>
      <h1>Count:{count}</h1>
      <button onClick={()=>{setCount(count+1)}}>Increment</button>
      <Child onClick={handleClick}/>
    </div>
  )
}
