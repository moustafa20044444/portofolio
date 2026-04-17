// src/App.js - ADD About
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';     // ← NEW
import Projects from './components/Projects';
import Contact from './components/Contact';
import './styles/App.css';

function App() {
  return (
    <div className="app">
      <div className="gradient-bg"></div>
      <div className="gradient-bg-alt"></div>
      <Navbar />
      <main>
        <Hero />
        <About />      {/* ← NEW */}
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;