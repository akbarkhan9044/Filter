import React from 'react'

export default function Revenue({revenu}) {
  "use no memo";
    console.log("Revenue Rendered");
  return (
    <div>
      <h1>Revenu:{revenu} </h1>
    </div>
  )
}
