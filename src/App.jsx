/*
import { useState } from "react";
import FirstComponent from "./components/FirstComponent";
const App = () => {
  const [x,setx] = useState(0)
  const btnClick = ()=>{
    console.log("Clicked");
    setx(x+1)
    console.log(x)
  }

  return (
    <div>
      <button onClick={()=>{btnClick()}}>click me</button>
      <FirstComponent data={x} fn={setx} />
    </div>
  );
};

export default App;
*/
/*
import {useRef,useState} from "react"
const App = () => {
  const [data,setData] = useState([]);
  const inputRef = useRef(null);
  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={()=>{setData([...data,inputRef.current.value])}}>Submit</button>
      {data.map((item,index)=>{return <h2 key={index}>{item}</h2>})}
    </div>
  )
}

export default App
*/

import Todo from "./Components/Todo"

function App() {
  return (
    <div>
      <Todo/>
    </div>
  )
}

export default App

