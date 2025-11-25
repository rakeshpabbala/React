import React, { useRef, useState } from 'react';
import './App.css';

function App3() {
  const passwordRef = useRef(null); 
  const [show, setShow] = useState(false);

  const password = () => {
    setShow(!show); 

    if (passwordRef.current.type === "password") {
      passwordRef.current.type = "text";
    } else {
      passwordRef.current.type = "password";
    }
  };

  return (
    <div className="App3" style={{alignContent: "center"}}>h
      <h1>Password Show/Hide Example</h1>
      
      <input 
        ref={passwordRef}
        type="password"
        style={{
          boxShadow: "revert", 
          padding: "10px", 
          border: "1px solid #aaa",
          marginRight: "10px"
        }} 
      />

      <button 
        onClick={password}
        style={{
          padding: "10px",
          border: "1px solid #aaa",
          cursor: "pointer"
        }}
      >
        {show ? "Hide" : "Show"}
      </button>

    </div>
  );
}

export default App3;