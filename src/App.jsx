import { useState } from "react";
import Users from "./components/Users";
function App(){
  const person = {
    name: "Shafin",
    age: 25,
    dept: "CSE",
    isRegular: true
  }
  const [count, setCount] = useState(0);
  return (
    <>
      <h1>Hello world</h1>
      {/* <Users person={person}></Users> */}
      <button onClick={() => setCount(count+1)}>Count: {count}</button>
    </>
  )
    
}

export default App;
