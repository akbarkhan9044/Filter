import React from 'react'
import { Navigate } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div>
      <h1>Welcome to Dashboard</h1>
    </div>
  )
}

export const HOCDashboard=(Component)=>{
    return(props)=>{
        const  loggedIn=localStorage.getItem("some");
        if(!loggedIn){
            return <Navigate to="/" />
        }
        return(
            <Component {...props}/>
        )
    }
}
