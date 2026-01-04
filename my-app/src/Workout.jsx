import React, { useState } from 'react';
function Greet(user){
    
    return(
        <>
        <h1>{user.name}</h1>
        
        </>
    )
 }
 export default Greet
 /*
const ColorToggle=()=>{
    const [color,setColor]=useState(false)
    const [count,setCount]=useState(0)
    const reset=()=>{
        setCount(0)
    }
    const inc=()=>{
        setCount(count+1)
    }
    const dec=()=>{
        setCount(count-1)
    }
    const tooglechange=()=>{
        setColor(preveState=>!preveState)
    }
    return (
        <>
        <div className='
        div'
        style={{
            width:"200px",
            height:"200px"
        }}>{color?"color is  light blue":"color is light coral"} </div>
        <button onClick={tooglechange}>TOOGLE</button>

        <h1>{count}</h1>
        <button className='btn-in' style={{
            width:" 70px",
            height:"20px"

        }} onClick={inc}>incriment</button>
         <button className='btn-in' style={{
            width:" 70px",
            height:"20px"

        }} onClick={dec}>decriment</button>
         <button className='btn-in' style={{
            width:" 70px",
            height:"20px"

        }} onClick={reset}>reset</button>
        </>
    )
}
export default ColorToggle*/
