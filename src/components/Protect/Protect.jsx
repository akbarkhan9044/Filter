import React from 'react'
import { Navigate } from 'react-router-dom'

export default function ProtectRoute({user,role,children}) {
    console.log("User",user);
    console.log("Role is",role);
    console.log("Children ",children);
    if(!user){
        return<Navigate to="/login" />
    }
    if(role !== "admin"){
     return   <Navigate to="/login"/>
    }
  return children;
}
