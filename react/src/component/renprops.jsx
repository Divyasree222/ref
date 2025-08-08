import React from 'react'

const renprops = ({data,handler}) => {
  return (
    <div>
      {data}
      <button onClick={()=>{handler}}>submit</button>
    </div>
  )
}

export default renprops
