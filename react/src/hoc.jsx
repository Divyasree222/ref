import React from 'react'
import Hoc2 from './hoc2';

 
const Count = (p) => {
 
    return (
        <div>
          
            <h3>{p.data}</h3>
            <button onClick={()=>{
                p.method();
            }}>Click </button>
    
        </div>
    )
}
 
export default Hoc2(Count)
 