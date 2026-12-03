import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  const [counter, setCount] = useState(0);

  function addValue() {
    if (counter < 20) {
      console.log("value added");
      setCount(counter + 1); // counter++ this  ++ / -- post prefix does problem in react as react setstate use the previous value
    } // and to be safe from value mutating  use of counter + 1 is good approach
  }

  const removeValue = () => {
    if (counter > 0) {
      console.log("value subtract");
      setCount(counter - 1);
    }
  };

  const reSet = () => {
    setCount(0);
  };

  return (
    <>
      <h3> Counter : {counter}</h3>
      <button onClick={addValue}> Add </button>
      <button onClick={removeValue}> Remove </button>
      <button onClick={reSet}>Reset</button>
    </>
  );
}

export default App;
