import React, {useEffect, useState } from 'react'

const Cleanup = () => {
    let [data,setdata]=useState(0)
    useEffect(()=>{
        setInterval(()=>{
            console.log(Hi)
        },2000)
       
        })
    }
  return (
    <div>
      {count+1}
      <Button onClick={()=>{setcount(count+1)}}>Submit</Button>
    </div>
  )


export default Cleanup

