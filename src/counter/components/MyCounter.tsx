import useCounter from "./hooks/useCounter";

export default function MyCounter() {
  const { add, substract, resetCounter, counter } = useCounter(0);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignContent: "center",
      }}
    >
      <h1>Counter: {counter}</h1>

      <div
        style={{
          display: "flex",
          gap: "10px",
          alignItems: "center",
          flexDirection: "column",
          marginTop: "15px",
        }}
      >
        <button onClick={add}>Add</button>
        <button onClick={substract}>Substrac</button>
        <button onClick={resetCounter}>Reset</button>
      </div>
    </div>
  );
}
