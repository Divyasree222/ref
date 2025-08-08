import React, { useState } from 'react'

const Rprops = (pro) => {
    const[data,updata]=useState(0)
    const handler=()=>{
        updata(count+1)
    }
  return (
    <div>
   {pro(data,handler)}      
      
    </div>
  )
}

export default Rprops
