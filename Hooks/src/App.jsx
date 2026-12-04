import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  const [counter, setCount] = useState(0);
  // interview logic
  function interviewLogic() {
    setCount(counter + 1); // this line setCount look at usestate whose value is 0 ,
    setCount(counter + 1); // so it gets reset here again look at use state is 0 + 1 =1,
    setCount(counter + 1); // same thing repeats  and still 1 answer usestate = 0 +1 = 1
  }
  function interviewLogic2() {
    setCount((prevCount) => prevCount + 1); // here a callback function which keeps the previous state value
    setCount((prevCount) => prevCount + 1); // now its 1 + 1 = 2
    setCount((prevCount) => prevCount + 1); // previous 2  + 1 = 3
  }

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
      <button onClick={interviewLogic}>interview logic</button>
      <button onClick={interviewLogic2}>interview logic 2</button>
    </>
  );
}

export default App;
