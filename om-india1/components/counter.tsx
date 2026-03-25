"use client";

import { useEffect, useState } from "react";

export default function Counter({ value }: { value: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value.replace(/\D/g, "")); // extract number
    if (!end) return;

    const duration = 1500;
    const incrementTime = 20;
    const step = Math.ceil(end / (duration / incrementTime));

    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {count}
      {value.includes("+") && "+"}
      {value.includes("%") && "%"}
      {value.includes("hr") && "hr"}
    </span>
  );
}