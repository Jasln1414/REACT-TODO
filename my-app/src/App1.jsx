import React from 'react';
import { useState } from 'react';

const App1 = () => {
    const [count,setCount]=useState(0)
   
    
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={(()=>setCount(count-1))}>deceremet</button>
      <button onClick={(()=>setCount(count+1))}>inceremet</button>
      <button onClick={(()=>setCount(0))}>reset</button>
    </div>
  );
}

export default App1;
