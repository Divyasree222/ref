import { useState } from 'react'
let Hoc2 = (WrapperCompo) => {
    let Function = () => {
        let [count, update] = useState(0)
        let updatedData = () => {
            update(count + 1)
        }
        return (
            <>
                <WrapperCompo data={count} method={updatedData} />
            </>
 
        )
    }
    return Function
}
export default Hoc2
 