import React, { useState } from 'react'

const WithHoverAnim = (WrappedComponent) => {
  return () => {
    const [isHover, setIsHover] = useState(false);

    const handleMouseEnter = () => {
        setIsHover(true);
    }

    const handleMouseExit = () => {
        setIsHover(false);
    }
    console.log(isHover);
    
    return (
       <div  onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseExit} style={isHover ? { backgroundColor: 'yellow'} : {}}> <WrappedComponent /> </div>
    )
  }
}

export default WithHoverAnim