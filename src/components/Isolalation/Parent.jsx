import React, { useState } from 'react'
import DashboardIsolation from './Dashboard'

export default function Parent() {
  "use no memo";
    const [count,setCount]=useState(0);
  return (
    <div>
        <button onClick={()=>{setCount(count+1)}}>Click Me {count}</button>
      <DashboardIsolation revenu="2000" user="akbarkhan904412"/>
    </div>
  )
}
