import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-logo" data-animate="slide-in-left">
          <a href="#home">FullStack Portfolio</a>
        </div>
        
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <button 
            className="nav-link"
            onClick={() => scrollToSection('about')}
            data-animate="fade-in"
            style={{ animationDelay: '0.1s' }}
          >
            About
          </button>
          <button 
            className="nav-link"
            onClick={() => scrollToSection('skills')}
            data-animate="fade-in"
            style={{ animationDelay: '0.2s' }}
          >
            Skills
          </button>
          <button 
            className="nav-link"
            onClick={() => scrollToSection('projects')}
            data-animate="fade-in"
            style={{ animationDelay: '0.3s' }}
          >
            Projects
          </button>
          <button 
            className="nav-link"
            onClick={() => scrollToSection('contact')}
            data-animate="fade-in"
            style={{ animationDelay: '0.4s' }}
          >
            Contact
          </button>
        </div>

        <div 
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          data-animate="fade-in"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;