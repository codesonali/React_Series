import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  
  const [counter,setCounter]= useState(0)

  // let counter=15

  const addValue=()=>{
    // console.log("clicked",counter);
    //counter=counter+1;
    setCounter(counter+1); 

  }
  const removeValue=()=>{
    setCounter(counter-1);
  }

  return (
    <>
    <div className="container">
    <div className="counter-card">
      <h1>Counter App</h1>
      <p className="subtitle">Manage your numbers</p>

      <div className="counter-display">
        {counter}
      </div>

      <div className="button-group">
        <button className="btn increase" onClick={addValue}>
          + Increase
        </button>

        <button className="btn decrease" onClick={removeValue}>
          - Decrease
        </button>
      </div>

      <button
        className="reset-btn"
        onClick={() => setCounter(0)}
      >
        Reset Counter
      </button>

      <p className="footer">Built with React & useState</p>
    </div>
  </div>
    </>
  )
}

export default App
