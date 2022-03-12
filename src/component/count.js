import { useState, useEffect } from "react";

export default function Count() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("count---->", count);
  }, [count]);

  //[] dependency array
  //when a component mounts.
  //when dependency changes.
  //when there is no dependency (second, argument) it will always run whenever any of the component state changes.

  const increment = () => {
    setCount(count + 1);
  };
  const decrement = () => {
    setCount(count - 1);
  };

  const renderButton = () => (
    <>
      <button
        onClick={decrement}
        type="button"
        style={{ width: 30, height: 30, borderRadius: 15 }}
      >
        -
      </button>
      {count}
      <button
        onClick={increment}
        type="button"
        style={{ width: 30, height: 30, borderRadius: 15 }}
      >
        +
      </button>
    </>
  );

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {renderButton()}
    </div>
  );
}
