"use client"

import { useState } from "react"
import Navbar from "../components/Navbar"

export default function FormPage() {
  const [name, setName] = useState("")
  const [submitted, setSubmitted] = useState(false)

// handle form submission
const handleSubmit = (e) => {
  e.preventDefault()
  setSubmitted(true)
}

  return (
    <div>
      <Navbar />
      <h2>Form Page</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>

      {submitted && <p>Hello, {name}!</p>}
    </div>
  )
}