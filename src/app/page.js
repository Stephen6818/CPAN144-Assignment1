import Navbar from "./components/Navbar"
import Message from "./components/Message"

export default function Home() {
  return (
    <div>
      <Navbar />
      <h1>Welcome to My Student Dashboard</h1>
      <Message text="This is Assignment 1 for CPAN-144." />
    </div>
  )
}
