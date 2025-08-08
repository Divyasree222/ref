import React, { useRef } from 'react'

const Ref = () => {
    let Reference=useRef();
  return (
    <div>
      <h1 ref={Reference}>Divya</h1>
      <button onClick={()=>{
        console.log(Reference.current.focus())
      }}>click</button>
    </div>
  )
}

export default Ref
