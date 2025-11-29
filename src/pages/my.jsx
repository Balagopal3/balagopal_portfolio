import React, { useEffect, useRef } from 'react';
import '../App.css';
import profileImage from '../components/balu.png';

const My = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const elements = heroRef.current.querySelectorAll('[data-animate]');
    elements.forEach((element, index) => {
      element.style.animationDelay = `${index * 0.2}s`;
    });
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-content">
        <div className="profile-section" data-animate="zoom-in">
          <div className="profile-image-container">
            <img
              src={profileImage}
              alt="Profile"
              className="profile-image"
            />
            <div className="profile-overlay">
              <div className="profile-text">
                <h2>Balagopal Salapakshi</h2>
                <p>Full-Stack Developer</p>
              </div>
            </div>
            <div className="profile-glow"></div>
          </div>
        </div>

        <div className="hero-text">
          <h1 className="hero-title" data-animate="slide-in-right">
            Balagopal Salapakshi
          </h1>
          <h3>Full-Stack Developer</h3>
          <p className="hero-subtitle" data-animate="slide-in-right">
            Building complete web applications from frontend to backend with modern technologies
          </p>

          <div className="tech-stack-preview" data-animate="fade-in-up">
            <span className="tech-badge">React</span>
            <span className="tech-badge">Node.js</span>
            <span className="tech-badge">MongoDB</span>
            <span className="tech-badge">Express</span>
            <span className="tech-badge">Python</span>
            <span className="tech-badge">PostgreSQL</span>
          </div>

          <div className="hero-buttons" data-animate="fade-in-up">
            <button onClick={() => scrollToSection('projects')} className="cta-button primary">
              View My Projects
            </button>
            <button onClick={() => scrollToSection('contact')} className="cta-button secondary">
              Get In Touch
            </button>
          </div>
        </div>
      </div>


      {/* Scroll Indicator */}
      <div className="scroll-indicator" data-animate="fade-in">
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
};

export default My;