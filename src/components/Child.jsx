import React, { memo } from 'react'

export default memo (function Child({handleClick}) {
  "use no memo";
    console.log("Child Rendered");
  return (
    <div>
      <button onClick={handleClick}>Click Me</button>
    </div>
  )
})
