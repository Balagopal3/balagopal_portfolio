import React, { useEffect, useRef } from 'react';

const Skills = () => {
  const skillsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.progress-fill');
            progressBars.forEach((bar) => {
              const width = bar.style.width;
              bar.style.width = '0%';
              setTimeout(() => {
                bar.style.width = width;
              }, 200);
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skills = [
    {
      category: "Frontend",
      technologies: ["React", "Next.js", "JavaScript (ES6+)", "TypeScript", "Redux", "Context API", "HTML5", "CSS3 "]
    },
    {
      category: "Backend", 
      technologies: ["Python", "Node.js", "Express.js", "SQL", "PostgreSQL", "MySQL"]
    },
    {
      category: "Database",
      technologies: ["MongoDB", "PostgreSQL", "MySQL", ]
    },
    {
      category: "Tools & DevOps",
      technologies: [" Git", " GitHub", "Vercel", "Netlify", "VS Code", "REST APIs", "Firebase"]  
    }
    
  ];

  return (
    <section className="skills-section" id="skills" ref={skillsRef}>
      <div className="container">
        <h2 className="section-title" data-animate="fade-in-up">Technical Skills</h2>
        <p className="section-subtitle" data-animate="fade-in-up">
          Technologies I work with to build amazing applications
        </p>
        
        <div className="skills-grid">
          {skills.map((skillCategory, index) => (
            <div 
              key={index} 
              className="skill-category-card"
              data-animate="flip-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="skill-category-title">{skillCategory.category}</h3>
              <div className="technologies-list">
                {skillCategory.technologies.map((tech, techIndex) => (
                  <span 
                    key={techIndex} 
                    className="technology-tag"
                    data-animate="zoom-in"
                    style={{ animationDelay: `${index * 0.1 + techIndex * 0.05}s` }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="skills-progress" data-animate="fade-in-up">
          <h3>Core Competencies</h3>
          <div className="progress-bars">
            <div className="progress-item">
              <div className="progress-header">
                <span>Full-Stack Development</span>
                <span>95%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{width: '95%'}} data-animate="progress-bar"></div>
              </div>
            </div>
            
            <div className="progress-item">
              <div className="progress-header">
                <span>API Design & Development</span>
                <span>90%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{width: '90%'}} data-animate="progress-bar"></div>
              </div>
            </div>
            
            <div className="progress-item">
              <div className="progress-header">
                <span>Database Design</span>
                <span>88%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{width: '88%'}} data-animate="progress-bar"></div>
              </div>
            </div>
            
            <div className="progress-item">
              <div className="progress-header">
                <span>DevOps & Deployment</span>
                <span>85%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{width: '85%'}} data-animate="progress-bar"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;