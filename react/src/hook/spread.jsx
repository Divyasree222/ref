import React, { useState } from 'react'

const Func = () => {
    let [data,update]=useState({
        name:'', age:''
    })
  return (
    <div>
        {JSON.stringify(data)}
    
      <input type="text" value={data.name} onChange={((e)=>{
        update({...data,name:e.target.value})
      })
    }/>
    <input type="number" value={data.age} onChange={((e)=>{update({...data,age:e.target.value})})}/>
    
    </div>
  )
}

export default Func