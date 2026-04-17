// src/components/Projects.jsx - ALL IMAGES FIXED
import React from 'react';
import '../styles/Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with real-time inventory management and payment integration.",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300&q=80",
      github: "https://github.com",
      live: "https://demo.com"
    },
    {
      title: "AI Analytics Dashboard",
      description: "Interactive dashboard with AI-powered insights and real-time data visualization.",
      tech: ["Next.js", "TypeScript", "Chart.js", "TensorFlow"],
      image: "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300&q=80",
      github: "https://github.com",
      live: "https://demo.com"
    },
    {
      title: "Task Management App",
  description: "Collaborative task manager with drag & drop interface and team collaboration features.",
  tech: ["Vue.js", "Firebase", "Socket.io"],
  image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300&q=80",  // ← PROGRAMMING THEME
  github: "https://github.com",
  live: "https://demo.com"
    },
    {
      title: "Portfolio Website",
    description: "Modern portfolio with glassmorphism, animations and premium design.",
    tech: ["React", "CSS3", "Framer Motion"],
    image: "https://i.ibb.co/3yW3Z5R/react-dev.jpg",  // ← React IDE + Browser
    github: "https://github.com",
    live: "https://portfolio.com"
    }
  ];

  return (
    <section id="projects" className="projects section-padding">
      <div className="container">
        <div className="projects-header">
          <h2 className="h2-gradient tracking-tight mb-6">
            Featured <span className="font-black text-glow">Projects</span>
          </h2>
          <p className="text-lg text-muted max-w-lg mx-auto">
            Hand-picked projects showcasing my skills in modern web development
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} loading="lazy" />
                <div className="project-overlay"></div>
              </div>
              
              <div className="project-content">
                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag font-medium">{tech}</span>
                  ))}
                </div>
                
                <h3 className="project-title font-black tracking-tight">{project.title}</h3>
                <p className="project-desc text-muted">{project.description}</p>
                
                <div className="project-links">
                  <a href={project.github} className="project-link github-link font-medium" target="_blank" rel="noopener">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.058-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.176 2.873.171 3.177.768.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    Source
                  </a>
                  <a href={project.live} className="project-link live-link font-semibold" target="_blank" rel="noopener">
                    Live Demo →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;