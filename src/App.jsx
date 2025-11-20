import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HomePage from './components/Home'
import Navbar from './components/Navbar'
import Home from './components/Home'

function App() {


  return (
    <>
    <Navbar/>
    <Home/>
    {/* <HomePage/> */}
    <div className='min-h-screen w-full bg-black'>hello</div>
    </>
  )
}

export default App
