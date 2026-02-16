"use client"

import { useState } from "react"
import Navbar from "../components/Navbar"

export default function CounterPage() {

  // useState to store count value
  const [count, setCount] = useState(0)

  return (
    <div>
      <Navbar />
      <h2>Counter Page</h2>

      {/* Display current count */}
      <p>Count: {count}</p>

      {/* Increase button */}
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      {/* Decrease button */}
      <button onClick={() => setCount(count - 1)}>
        Decrease
      </button>
    </div>
  )
}