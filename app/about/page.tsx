"use client";

import { useState } from "react";

export default function About() {
  const [count, setCount] = useState(0);
  return (
    <div className="">
      <div className="text-lg text-violet-700">About Page</div>

      <h1>Count: {count}</h1>
      <button
        className="bg-pink-500 p-4 rounded"
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Increment
      </button>

      <button
        className="bg-sky-500 p-4 rounded"
        onClick={() => {
          if (count > 0) {
            setCount(count - 1);
          }
        }}
      >
        Decrement
      </button>
    </div>
  );
}
