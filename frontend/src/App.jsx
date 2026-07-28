import React from 'react'
import Navbar from './components/LandingPage/Navbar'
import Hero from './components/LandingPage/Hero'
import Features from './components/LandingPage/Features';
import HowItWorks from './components/LandingPage/Howitworks';
// import Testimonials from './components/LandingPage/Testimonials';
import FAQ from './components/LandingPage/FAQ';
import Footer from './components/LandingPage/Footer';



function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white transition-all duration-300">
      <Navbar />
      <Hero/>
      <Features/>
      <HowItWorks/>
      {/* <Testimonials/> */}
      <FAQ/>
      <Footer/>
    </div>
  );
}

export default App
