import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setAnimated(true);
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Full-Stack Developer
          </h1>
          <p className="hero-subtitle">
            Building complete web applications from frontend to backend
          </p>
          
          <div className="tech-stack-preview">
            <span className="tech-badge">React</span>
            <span className="tech-badge">Node.js</span>
            <span className="tech-badge">MongoDB</span>
            <span className="tech-badge">Express</span>
            <span className="tech-badge">Python</span>
            <span className="tech-badge">PostgreSQL</span>
          </div>

          <div className="hero-buttons">
            <Link to="/projects" className="cta-button primary">
              View My Projects
            </Link>
            <Link to="/skills" className="cta-button secondary">
              My Tech Stack
            </Link>
          </div>
        </div>
        
      
      </section>

      <section className="quick-intro">
        <div className="intro-container">
          <h2>Full-Stack Capabilities</h2>
          <div className="intro-grid">
            <div className="intro-card" style={{ animationDelay: '0s' }}>
              <div className="intro-icon">🎯</div>
              <h3>Frontend Development</h3>
              <p>React, Vue.js, TypeScript, Redux, Responsive Design, PWA</p>
            </div>
            <div className="intro-card" style={{ animationDelay: '0.2s' }}>
              <div className="intro-icon">⚙️</div>
              <h3>Backend Development</h3>
              <p>Node.js, Express, Python, Django, REST APIs, GraphQL</p>
            </div>
            <div className="intro-card" style={{ animationDelay: '0.4s' }}>
              <div className="intro-icon">🗄️</div>
              <h3>Database & DevOps</h3>
              <p>MongoDB, PostgreSQL, MySQL, Docker, AWS, CI/CD</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;