import "./App.css";
import { Card } from "./Components/Card";


function App() {
  
  return (
    <>
  
    <h1 className='bg-blue-300 text-black p-4 rounded-xl mb-4'>Tailwind Test</h1>

    <Card username="chai aur code" views="1000"/>
    <Card  username="sonalistv" views="900"/>
    <Card  username="pexels images" />
    
    </>
  );
}

export default App;
