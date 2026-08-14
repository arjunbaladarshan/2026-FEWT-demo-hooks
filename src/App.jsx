import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import { useState } from "react";

function Increment() {
  // let count = 0; // this is variable
  const [count, setCount] = useState(0); // this is state
  return (
    <>
      <h1>Count = {count}</h1>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Increment
      </button>
    </>
  );
}

function ChangeImgLocation() {
  // let leftPos = 0;
  const [leftPos, setLeftPos] = useState(0);
  return (
    <>
      <button
        onClick={() => {
          setLeftPos(300);
        }}
      >
        Move Right
      </button>
      <img
        src={
          "https://du-website.s3.ap-south-1.amazonaws.com/U01/Faculty-Photo/15---28-04-2023-02-07-35.jpg"
        }
        style={{ position: "relative", left: leftPos + "px" }}
        width={"100px"}
      />
    </>
  );
}

function App() {
  return (
    <>
      {/* <Increment /> */}
      <ChangeImgLocation />
    </>
  );
}

export default App;
