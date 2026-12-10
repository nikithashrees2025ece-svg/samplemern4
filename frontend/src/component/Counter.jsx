import React from 'react'
import { useState } from 'react'

const Counter = () => {
   // const [state,setState]= useState(initialValue);
  const [count,setCount]=useState(0);
  const handleIncrement=()=>{
    setCount(count  =>count+1);
    setCount(count  =>count+1);
     setCount(count  =>count+1);

  }
  const handleDecrement=()=>{
    setCount(count-1)
  }
  const handleReset=()=>{
    setCount(0)
  }
   return (
    <div>
        <h1>Counter Application</h1>
        <p>Count is {count}</p>
        <button onClick={handleIncrement}>Increment</button>
        {/* <button onClick={handleDecrement}>Decrement</button>
        <button onClick={handleReset}>Reset</button> */}
    </div>
    
  )
}

export default Counter