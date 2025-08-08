import React from 'react'

const RenderProps = ({name}) => {
  return (
    <div>
      {name()}
    </div>
  )
}

export default RenderProps
