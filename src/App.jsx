import React from 'react';
import Navbar from './components/navebar';
import Footer from './components/footer';
import Hero from './pages/my';
import About from './pages/About';
import Skills from './pages/skils';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

import './App.css';
import BackgroundAnimation from './components/BackgroundAnimation';

function App() {
  

  return (
    <div className="App">
      <BackgroundAnimation />
      <Navbar />
      
      <main className="single-page">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;