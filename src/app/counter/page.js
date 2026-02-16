"use client"
import { useState } from "react"
import Navbar from "../components/Navbar"

export default function CounterPage() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Navbar />
      <h2>Counter Page</h2>
      <p>Count: {count}</p>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrease
      </button>
    </div>
  )
}