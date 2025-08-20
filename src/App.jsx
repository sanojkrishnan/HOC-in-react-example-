import React from 'react'
import Title, { TitleWithHoverAnim } from "./components/title";
import Paragraph, { ParagraphWithHoverAnim } from './components/paragraph';
function App() {
    return ( 
    <div>
        <TitleWithHoverAnim />
        <ParagraphWithHoverAnim />
    </div>
    )
  
}

export default App
