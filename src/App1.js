import React, { useState, useEffect } from 'react';

function App1() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>Current Time</h1>
      <h2>{time.toLocaleTimeString()}</h2>
    </div>
  );
}

export default App1;