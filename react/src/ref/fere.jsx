import React,{useRef} from 'react'

const Fere = () => {
    let reference=useRef()
  return (
    <div>
      <h1 ref={reference}>count</h1>
      <Button onClick={()=>{
        console.log(reference.current.focus())
      }}></Button>
    </div>
  )
}

export default Fere