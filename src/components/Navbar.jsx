// src/components/Navbar.jsx - CENTERED VERSION
import React, { useState, useEffect } from 'react';
import '../styles/Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        {/* Logo - LEFT */}
        <div className="logo">
          Moustafa's <span className="font-black text-glow"> Portofolio</span>.
        </div>

        {/* Nav Links - CENTER */}
        <div className="nav-center">
          <ul className={`nav-links ${mobileOpen ? 'active' : ''}`}>
            <li><a href="#home" className="nav-link font-medium">Home</a></li>
            <li><a href="#about" className="nav-link font-semibold">About</a></li>
            <li><a href="#projects" className="nav-link font-semibold">Projects</a></li>
            <li><a href="#contact" className="nav-link font-medium">Contact</a></li>
          </ul>
        </div>

        {/* CTA Button - RIGHT */}
       

        {/* Mobile Menu */}
        <button 
          className="mobile-menu-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          ☰
        </button>
      </div>
    </nav>
  );
};

export default Navbar;