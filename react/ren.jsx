import React from 'react'

const Ren = ({data,handler}) => {
  return (
    <div>
      {data}
      <button onClick={()=>{handler()}}>submit</button>
    </div>
  )
}

export default Ren
