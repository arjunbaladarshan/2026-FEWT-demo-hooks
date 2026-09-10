import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import { useEffect, useState } from "react";
import MovieList from "./MovieList";

function App() {
  const [data, setData] = useState({
    username: "",
    firstname: "",
    lastname: "",
    age: "",
    rollNo: "",
  });
  console.log("data = ", data);
  return (
    <>
      <input
        placeholder="Enter Username"
        type="text"
        onChange={(e) => {
          setData({
            ...data,
            username: e.target.value,
          });
        }}
      />
      <br />
      <input
        type="text"
        placeholder="Enter Firstname"
        onChange={(e) => {
          setData({
            ...data,
            firstname: e.target.value,
          });
        }}
      />
      <br />
      <input
        type="text"
        placeholder="Enter LastName"
        onChange={(e) => {
          setData({
            ...data,
            lastname: e.target.value,
          });
        }}
      />
      <br />
      <input
        type="text"
        placeholder="Enter Age"
        onChange={(e) => {
          setData({
            ...data,
            age: e.target.value,
          });
        }}
      />
      <br />
      <input
        type="text"
        placeholder="Enter Age"
        onChange={(e) => {
          setData({
            ...data,
            rollNo: e.target.value,
          });
        }}
      />
      UserName = {data.username}
      <br />
      Firstname = {data.firstname}
      <br />
      Lastname = {data.lastname}
      <br />
      Age = {data.age}
      <br />
      Roll = {data.rollNo}
      <br />
    </>
  );
}

export default App;
