import React from 'react'
import WithHoverAnim from '../hoc/WithHoverAnim';


const Paragraph = () => {
  return (
    <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat harum quam optio doloremque facilis, error incidunt in eius itaque excepturi eum recusandae repellat unde sit cupiditate, nulla perspiciatis aspernatur impedit commodi. Ut rem deleniti delectus!
    </p>
  )
}
export default Paragraph;
export const ParagraphWithHoverAnim = WithHoverAnim(Paragraph);