import React from 'react'
import WithHoverAnim from '../hoc/WithHoverAnim'


const Title = () => {
   
  return (
    <h1>
        Welcome to web diary
    </h1>
  )
}

export default Title;
export const TitleWithHoverAnim = WithHoverAnim(Title);