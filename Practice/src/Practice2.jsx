import React, { useState } from 'react';

const Practice = () => {
    const [count,setCount]=useState(0)
    const incriment=()=>{
        setCount(count+1)

    }
    const reset=()=>{
        setCount(0)

    }
    const decriment=()=>{
        setCount(count-1)

    }

    
  return (
    <div>
      <button className='btn-click-1' onClick={incriment}>incriment</button>
      <button className='btn-click-2' onClick={reset}>reset</button>
      <button className='btn-click-3' onClick={decriment}>decriment</button>
      </div>
    
    

  );
}

export default Practice;
