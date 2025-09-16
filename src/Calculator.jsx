import React, { useState } from "react";

const Calculator = () => {
  const [input, setInput] = useState("");  // stores user input
  const [result, setResult] = useState(""); // stores evaluated result

  // Append numbers/operators to input
  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  // Clear everything
  const handleClear = () => {
    setInput("");
    setResult("");
  };

  // Delete last character
  const handleBackspace = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  // Evaluate expression
  const handleCalculate = () => {
    try {
      // eslint-disable-next-line no-eval
      const evalResult = eval(input);
      setResult(evalResult);
    } catch (error) {
      setResult("Error");
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>React Calculator</h2>
      <div
        style={{
          width: "250px",
          margin: "0 auto",
          border: "2px solid black",
          borderRadius: "8px",
          padding: "10px",
        }}
      >
        {/* Display */}
        <div
          style={{
            background: "#f0f0f0",
            padding: "10px",
            textAlign: "right",
            fontSize: "20px",
            borderRadius: "5px",
            minHeight: "40px",
          }}
        >
          {input || "0"}
          <div style={{ fontSize: "16px", color: "gray" }}>{result}</div>
        </div>

        {/* Keypad */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "10px",
            marginTop: "15px",
          }}
        >
          <button onClick={handleClear}>C</button>
          <button onClick={handleBackspace}>⌫</button>
          <button onClick={() => handleClick("%")}>%</button>
          <button onClick={() => handleClick("/")}>/</button>

          <button onClick={() => handleClick("7")}>7</button>
          <button onClick={() => handleClick("8")}>8</button>
          <button onClick={() => handleClick("9")}>9</button>
          <button onClick={() => handleClick("*")}>*</button>

          <button onClick={() => handleClick("4")}>4</button>
          <button onClick={() => handleClick("5")}>5</button>
          <button onClick={() => handleClick("6")}>6</button>
          <button onClick={() => handleClick("-")}>-</button>

          <button onClick={() => handleClick("1")}>1</button>
          <button onClick={() => handleClick("2")}>2</button>
          <button onClick={() => handleClick("3")}>3</button>
          <button onClick={() => handleClick("+")}>+</button>

          <button onClick={() => handleClick("0")} style={{ gridColumn: "span 2" }}>
            0
          </button>
          <button onClick={() => handleClick(".")}>.</button>
          <button onClick={handleCalculate}>=</button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
