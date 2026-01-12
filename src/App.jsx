import React from 'react';
import Hero from './components/Hero';
import Services from './components/About';
import Homepage from './components/Homepage';
import Process from './components/Process';
import Contact from './components/Contact';
import Stats from './components/Stats';
import Navbar from './components/Navbar';
import Cursor from './components/Cursor';

function App() {
  return (
    <div className="app-container">
      <Cursor />
      <Navbar />
      <Hero />
      <Services />
      <Stats />
      <Process />
      <Contact />
    </div>
  );
}

export default App;
