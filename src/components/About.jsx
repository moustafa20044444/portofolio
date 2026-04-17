// src/components/About.jsx
import React from 'react';
import '../styles/About.css';

const About = () => {
  const skills = [
    { name: 'React.js', level: '95%', color: '#61DAFB' },
    { name: 'JavaScript', level: '90%', color: '#F7DF1E' },
    { name: 'Node.js', level: '85%', color: '#339933' },
    { name: 'CSS3', level: '95%', color: '#1572B6' },
    { name: 'TypeScript', level: '80%', color: '#3178C6' },
    { name: 'MongoDB', level: '75%', color: '#47A248' },
    { name: 'Next.js', level: '70%', color: '#000000' },
    { name: 'Tailwind', level: '85%', color: '#38BDF8' }
  ];

  return (
    <section id="about" className="about section-padding">
      <div className="container">
        <div className="about-header">
          <h2 className="h2-gradient tracking-tight mb-6">
            About <span className="font-black text-glow">Me</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Passionate full-stack developer with 3+ years of experience creating stunning web applications.
          </p>
        </div>

        <div className="about-content">
          {/* Bio */}
          <div className="bio-card">
            <div className="bio-content">
              <h3 className="font-black tracking-tight mb-6 text-2xl">Hi, I'm Moustafa</h3>
              <p className="text-muted mb-6 leading-relaxed">
                I'm a passionate developer who loves turning complex problems into simple, beautiful, and intuitive designs. 
                My journey in web development started 3 years ago, and I've never looked back.
              </p>
              <p className="text-muted mb-8 leading-relaxed">
                I specialize in modern JavaScript frameworks and love building everything from small websites to scalable full-stack applications.
                When I'm not coding, you'll find me exploring new technologies or working on personal projects.
              </p>
              
              <div className="bio-stats">
                <div className="stat-item">
                  <div className="stat-number font-black text-3xl">50+</div>
                  <div className="stat-label text-muted">Projects</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number font-black text-3xl">3+</div>
                  <div className="stat-label text-muted">Years Exp</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number font-black text-3xl">100%</div>
                  <div className="stat-label text-muted">Satisfaction</div>
                </div>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="skills-section">
            <h3 className="section-title font-black tracking-tight mb-10">Skills & Expertise</h3>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div key={index} className="skill-card">
                  <div className="skill-header">
                    <span className="skill-name font-semibold">{skill.name}</span>
                    <span className="skill-level font-medium">{skill.level}</span>
                  </div>
                  <div className="skill-bar">
                    <div 
                      className="skill-progress" 
                      style={{ 
                        width: skill.level,
                        backgroundColor: skill.color 
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;