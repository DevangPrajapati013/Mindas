import { useState } from 'react'
import './App.css'
import Navbar from './Navbar/Navbar'
import Home from './Home/Home'
import About from './About/About'
import Work from './Work/Work'
import Lifestyle from './LifeStyle/Lifestyle'
import Footer from './footer/Footer'

function App() {

  return (
    <>
      <div>
       <Navbar/> 
       <Home/>
       <About/>
       <Work/>
       <Lifestyle/>
  <Footer/>
      </div>
      
    </>
  )
}

export default App
