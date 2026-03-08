import React from 'react'

export default function User({user}) {
  "use no memo";

    console.log("User rendered");
  return (
    <div>
      <h1>Welcome to {user}</h1>
    </div>
  )
}
