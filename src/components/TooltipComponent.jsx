import React from 'react'
import Tooltip from './Tooltip'

const TooltipComponent = () => {
  return (
    <div style={{marginTop: '80px', textAlign: 'center'}}>
        <Tooltip content="This is a tooltip example">
            <button style={{padding: '10px 20px', fontSize: '16px'}}>Hover over me</button>
        </Tooltip>
    </div>
  )
}

export default TooltipComponent