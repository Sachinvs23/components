import React, { useRef } from 'react'

const Tooltip = ({content, children}) => {
  const ref = useRef(null);
  const [visible, setVisible] = React.useState(false);
  return (
    <span
    ref={ref}
    style={{position: 'relative', display: 'inline-block'}}
    onMouseEnter={()=> setVisible(true)}
    onMouseLeave={()=> setVisible(false)}
    tabIndex={0}
    >
      {children}
      {visible && (
        <div style={{
          position: 'absolute',
          bottom: '100%',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: '#333',
          color: '#fff',
          padding: '5px 10px',
          borderRadius: '4px',
          whiteSpace: 'nowrap',
          zIndex: 1000,
        }}>
          {content}
        </div>
      )}
    </span>
  )
}

export default Tooltip