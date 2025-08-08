import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import Count from './hoc'
import RenderProps from './renprops'
import Props from './props'
import Render from '../render'
import Ren from '../ren'
import Rprops from './component/rprops'
import Ref from './ref/ref'
import Fere from './ref/fere'
import Func from './hook/spread'


const App = () => {
 
  let [show, update] = useState(0)
  return (
    <div>
      {/* {show}<br></br><br></br>
      <button onClick={() => {
        update(
          show == false ? true : false
        )
      }}>Show</button>
      {show && <Counter />}
      <Cleanup/> */}
      
      {/* <button onClick={() => {
 
        update(show == false ? true : false)
 
 
      }}>Display</button>
      {show == true && <CleanUp />} */}
      <Func/>
      
   
 
 
 
 
    </div>
  )
}

  

export default App
