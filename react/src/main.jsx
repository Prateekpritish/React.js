import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import React from "react";

function MyApp() {
  return <h1>Welcome to React JS ! </h1>;
}

function MyApp2() {
  const username = "prateek";
  return <h1>Hello username is : {username}</h1>;
}

const ReactElement = React.createElement(
  // this is what done  by transpiler when we write a jsx code
  "a", // we write simple html with tags but behind the scenes
  { href: "https://www.google.com", target: "_blank" }, // syntax is break like this and executed
  "click to visit google",
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <>
      {" "}
      // never forget fragmented tags (<></>) when using multiple elemnets tags
      {ReactElement} // put those inside it the fragmented tags
      <MyApp />
      <App />
      <MyApp2 />
    </>
  </StrictMode>,
);
