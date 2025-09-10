import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Benner from './components/Benner'
import MainText from './components/MainText'
import Footer from './components/Footer'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header />

    <Benner />

    <MainText />

    <Footer />
    </>
  )
}

export default App
