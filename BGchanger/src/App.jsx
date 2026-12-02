import { useState } from "react"


function App() {
  const [color,setColor]=useState("magenta")

  return (
  <>
  <div className="w-full h-screen duration-200"
  style={{backgroundColor:color}}
  >
    
    <div className="fixed flex flex-wrap justify-center bottom-15 inset-x-0 px-2">
      <div className="flex flex-wrap justify-center gap-4 shadow-xl bg-white px-3 py-2 rounded-2xl">
        <button 
        onClick={()=>setColor("red")}
        className="outline-none px-3 py-2 rounded-xl text-white"
        style={{background:"Red"}}>Red</button>
        <button 
        onClick={()=>setColor("blue")}
        className="outline-none px-3 py-2 rounded-xl text-white "
        style={{background:"blue"}}>Blue</button>
        <button 
        onClick={()=>setColor("green")}
        className="outline-none px-3 py-2 rounded-xl text-white "
        style={{background:"green"}}>Green</button>
        <button 
        onClick={()=>setColor("brown")}
        className="outline-none px-3 py-2 rounded-xl text-white"
        style={{background:"brown"}}>Brown</button>
        <button 
        onClick={()=>setColor("purple")}
        className="outline-none px-3 py-2 rounded-xl text-white "
        style={{background:"purple"}}>Purple</button>
      </div>
    </div>
  </div>
  </>
  )
}

export default App
