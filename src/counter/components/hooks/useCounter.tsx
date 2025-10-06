import { useState } from "react";

export default function useCounter(initialValue: number = 10) {
  const [counter, setCounter] = useState(initialValue);

  const add = () => {
    setCounter(counter + 1);
  };

  const substract = () => {
    setCounter((prevState) => prevState - 1);
  };

  const resetCounter = () => {
    setCounter(initialValue);
  };
  return { add, substract, resetCounter, counter };
}
