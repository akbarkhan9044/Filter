import React, { useState } from 'react'
import Normal from './Normal';

const Lazy=React.lazy(()=>import("./Heavy"));
export default function HomeLazy() {
 const [show,setShow]=useState(false);
  return (
    <div>
      <Normal/>
    <button onClick={()=>{
      setShow(!show)
    }}>Click Me</button>
      { show &&(
        <React.Suspense>
          <Lazy/>
        </React.Suspense>
      )}
    </div>
  )
}
