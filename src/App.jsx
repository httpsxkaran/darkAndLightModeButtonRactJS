import React, { useState } from 'react'

function App() {
  
  const [data,setData]= useState(0)
  const increment=()=>{
    setData(data+1)
  } 
  function decrement() {
    setData(data-1)
  }

 
  return (
    <div className={`flex  flex-col gap-5`}>
      <h1 className={`h-10 w-50 broder-black text-2xl `}>The number is : {data}</h1>
      <button onClick={increment} className={`h-10 w-30 bg-red-900 text-white rounded-3xl `}>Increment</button> 
      <button onClick={decrement} className={`h-10 w-30 bg-red-900 text-white rounded-3xl`}>Decrement</button>
    </div>
  )
}

export default App