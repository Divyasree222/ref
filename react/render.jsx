import React,{useState} from 'react'

const Render = ({pro}) => { 
    const[data,setdata]=useState(0)

    const handler=()=>{
       setdata(data+1)
    }
  return (
    <div>
      {
     pro(data,handler)
      }
    </div>
  )
}

export default Render
