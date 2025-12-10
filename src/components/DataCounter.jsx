import React, { useReducer, useState } from "react";
import CounterReducer from "./CounterReducer";

const DataCounter = () => {
  const [inputValue, setInputValue] = useState("");

  const [state, dispatch] = useReducer(CounterReducer, { count: 0 });

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Count: {state.count}</h1>

      <button onClick={() => dispatch({ type: "INCREMENT" })}>
        +
      </button>

      <button onClick={() => dispatch({ type: "DECREMENT" })}>
        -
      </button>

      <button onClick={() => dispatch({ type: "RESET" })}>
        Reset
      </button>

      <div style={{ marginTop: "20px" }}>
        <input
          type="number"
          placeholder="Enter value..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />

        <button onClick={() => dispatch({ type: "SET_VALUE", payload: Number(inputValue) })}>
          Set
        </button>
      </div>
    </div>
  );
};

export default DataCounter;
