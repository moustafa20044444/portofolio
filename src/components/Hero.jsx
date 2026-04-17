// src/components/Hero.jsx
import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <div className="tag font-medium tracking-wide uppercase text-sm">
            Full Stack Developer
          </div>
          <h1 className="h1-gradient tracking-tight mb-6">
            Hi, I'm <span className="font-black text-glow">Your Name</span>
          </h1>
          <p className="text-lg text-muted leading-relaxed max-w-md mb-10">
            Crafting stunning digital experiences with modern web technologies. 
            From pixel-perfect designs to scalable applications.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn-primary font-semibold">View Projects</a>
            <a href="/resume.pdf" className="btn-secondary font-medium" download>Download CV</a>
          </div>
        </div>
        
        <div className="profile-card">
          <div className="profile-3d">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face" 
              alt="Profile" 
              className="profile-img"
            />
            <div className="floating-tech">
              <div className="tech-badge font-mono">⚛️</div>
              <div className="tech-badge font-mono">🚀</div>
              <div className="tech-badge font-mono">⚡</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;