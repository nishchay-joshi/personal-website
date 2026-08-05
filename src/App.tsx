import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Hero from "./components/hero/Hero";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Hero></Hero>
    </>
  )
}

export default App
