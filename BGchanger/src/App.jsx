import { useState } from "react";
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'

function App() {
  const [color, setColor] = useState("white");

  return (
    <>
      <div
        className=" w-full h-full p-29 fixed "
        style={{ backgroundColor: color }}
      >
        <div
          className=" p-3 my-110 rounded-3xl  "
          style={{ backgroundColor: "grey" }}
        >
          <div className=" flex  items-center  ">
            <button
              className="bg-red-600 rounded-xl  inset-2 mx-auto px-12 py-2 text-white"
              onClick={() => setColor("red")}
            >
              Red
            </button>
            <button
              className="bg-blue-600 rounded-xl  inset-2 mx-auto px-12 py-2 text-white"
              onClick={() => setColor("blue")}
            >
              Blue
            </button>
            <button
              className="bg-yellow-600 rounded-xl  inset-2 mx-auto px-12 py-2 text-white"
              onClick={() => setColor("yellow")}
            >
              Yellow
            </button>
            <button
              className="bg-green-600 rounded-xl  inset-2 mx-auto px-12 py-2 text-white"
              onClick={() => setColor("green")}
            >
              Green
            </button>
            <button
              className="bg-black rounded-xl  inset-2 mx-auto  px-12 py-2 text-white"
              onClick={() => setColor("black")}
            >
              Black
            </button>
            <button
              className="bg-purple-400 rounded-xl px-12 py-2 inset-2 mx-auto  text-white"
              onClick={() => setColor("purple")}
            >
              Purple
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
