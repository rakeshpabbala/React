import React, { useState, useEffect } from "react";

function App2() {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    const quotes = [
      "This is Rakesh",  
      "Believe in yourself!",
      "Every moment is a fresh beginning.",
      "Dream big and dare to fail.",
      "Turn your wounds into wisdom.",
      "Stay hungry, stay foolish."
    ];

    const random = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[random]);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>Quote of the Moment</h1>
      <h2 style={{ marginTop: "20px", color: "purple" }}>{quote}</h2>
    </div>
  );
}

export default App2;