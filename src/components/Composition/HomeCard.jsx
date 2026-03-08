import React from 'react'

export default function HomeCard({children}) {
  return (
    <div style={{
        color:"white",
        borderRadius:"20px",
        height:"200px",
        width:"200px",
        background:"black",
        display:"flex",
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"center",
        margin:"50px"
    }}>
      {children}
    </div>
  )
}
