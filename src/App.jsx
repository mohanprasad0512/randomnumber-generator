 import React, { useState } from "react";
import "./App.css";

function App() {
  const [randomNumber, setRandomNumber] = useState(null);

  const generateNumber = () => {
    const num = Math.floor(Math.random() * 100) + 1; // 1 to 100
    setRandomNumber(num);
  };

  return (
    <div className="container">
      <h1>Random Number Generator</h1>

      {randomNumber === null ? (
        <p className="message">No number generated yet</p>
      ) : (
        <p className="number">{randomNumber}</p>
      )}

      <button onClick={generateNumber}>
        Generate Random Number
      </button>
    </div>
  );
}

export default App;