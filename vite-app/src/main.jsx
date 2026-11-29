import React from 'react'
import { createRoot } from 'react-dom/client'

// import App from './App.jsx'

const newElement=(
  <a href="https://google.com" target="_blank">Visit Google </a>
)

const username="sonalistv"

const reactElement=React.createElement(
  'a',
  {href:'https://google.com' ,target:'_blank'},
  'click me to visit google',
  newElement
)

createRoot(document.getElementById('root')).render(
  <>
    {reactElement}
    {newElement}
    <h2>{username}</h2>
  </>
  
)
