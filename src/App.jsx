import React from 'react'
import Hero from './components/Hero'
import Countdown from './components/Countdown'
import Testimonials from './components/Testimonials'
import Faqs from './components/Faqs'
import Footer from './components/Footer'
import About from './components/About'
import Curriculum from './components/Curriculum'

const App = () => {
  return (
    <div>
      <Hero/>
      <About/>
      <Countdown />
      <Curriculum/>
      <Testimonials/>  
      <Faqs/>
      <Footer/>
    </div>
  )
}

export default App
