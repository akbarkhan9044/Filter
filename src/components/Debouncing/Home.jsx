import React, { useEffect, useState } from 'react'

export default function Debounce() {
const [searchTerm,setSearchTerm]=useState("");

useEffect(()=>{
    let time=setTimeout(()=>{
        console.log("Searching...."+searchTerm);
        
    },2000);
    return()=>{
        clearTimeout(time);
    }
},[searchTerm])
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Debounce Demo</h1>
      <input
      type="text"
      placeholder='Enter Search...'
      value={searchTerm}
      onChange={(e)=>{setSearchTerm(e.target.value)}}
      className="w-full max-w-md px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-700 placeholder-gray-400 transition-all"
      />
    </div>
  )
}
