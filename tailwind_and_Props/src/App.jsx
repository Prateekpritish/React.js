import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import Cards from "./components/cards";

function App() {
  const myObj = {
    title: "Default",
    area: "Default",
  };
  return (
    <>
      <div className=" bg-black ">
        <h1 className="bg-green-400 mx-auto w-fit rounded-xl text-justify text-center p-2 text-black text-xl  ">
          Tailwind test
        </h1>
      </div>

      <Cards title="A Man in Wild" area="Mountain" />
      <Cards title="Sun Rising" area="Everest" />
      <Cards {...myObj} title="Man vs Wild" />
    </>
  );
}

export default App;
