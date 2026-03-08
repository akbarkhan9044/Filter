import { memo } from 'react'

export default memo(function Child({onClick}) {

    console.log("Child Rendered")
  return (
    <div>
      <button onClick={onClick}>Child</button>
    </div>
  )
})
