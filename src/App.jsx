import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [input, setInput] = useState("");

  const appendValue = (value) => {
    const operators = ["+", "-", "*", "/", "%"];

    // Prevent double operators
    if (
      operators.includes(value) &&
      operators.includes(input.slice(-1))
    ) {
      return;
    }

    setInput((prev) => prev + value);
  };

  const calculate = () => {
    try {
      // Safe calculation using Function constructor
      const result = Function(`"use strict"; return (${input})`)();
      setInput(result.toString());
    } catch {
      setInput("Error");
    }
  };

  const clear = () => setInput("");
  const deleteLast = () => setInput((prev) => prev.slice(0, -1));

  // 🔥 Full Keyboard + Numpad Support
  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key;
      const operators = ["+", "-", "*", "/", "%"];

      if (!isNaN(key)) {
        appendValue(key);
      } else if (operators.includes(key) || key === ".") {
        appendValue(key);
      } else if (key === "Enter") {
        calculate();
      } else if (key === "Backspace") {
        deleteLast();
      } else if (key === "Escape") {
        clear();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [input]);

  const buttons = [
    "7","8","9","/",
    "4","5","6","*",
    "1","2","3","-",
    "0",".","%","+"
  ];

  return (
    <div className="calculator">
      <h2>Python Calculator</h2>

      <input type="text" value={input} readOnly />

      <div className="buttons">
        {buttons.map((btn, index) => (
          <button key={index} onClick={() => appendValue(btn)}>
            {btn}
          </button>
        ))}

        <button className="clear" onClick={clear}>C</button>
        <button className="delete" onClick={deleteLast}>DEL</button>
        <button className="equal" onClick={calculate}>=</button>
      </div>
    </div>
  );
}