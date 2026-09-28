import React from 'react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: " E-Commerce Platform ",
      description: "Developed a full-stack e-commerce platform supporting product browsing, cart management, user authentication, inventory controls, and admin operations.",
      image: "/src/components/image.png",
      technologies: ["React.js", , "Node.js", "REST API", "Supabase", "JWT"],
      category: "Full-Stack",
      // github: "#",
      // live: "#"
    },
    {
      id: 2,
      title: "Service Booking System",
      description: "Productivity application with real-time updates, team collaboration, and project tracking features.",
      image: "/src/components/projuct2.png", 
      technologies: ["React", "Firebase", "Shadcn/UI", " react-hook-form"],
      category: "Frontend",
      // github: "#",
      // live: "#"
    },
    {
      id: 3,
      title: "Headless CMS Website Migration",
      description: "Scalable backend API with authentication, documentation, and multiple database support.",
      image: "/src/components/projuct3.png",
      technologies: ["Node.js", "Express", "PostgreSQL", "JWT", "Swagger"],
      category: "Backend", 
      // github: "#",
      live: "https://srkmart.vercel.app/"
    }
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <h2 className="section-title" data-animate="fade-in-up">My Projects</h2>
        <p className="section-subtitle" data-animate="fade-in-up">
          Some of my recent work and personal projects
        </p>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className="project-card"
              data-animate="slide-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-links">
                    {/* <a href={project.live} className="project-link">Live Demo</a>
                    <a href={project.github} className="project-link">GitHub</a> */}
                  </div>
                </div>
                <div className="project-glow"></div>
              </div>
              
              <div className="project-content">
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                
                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex} 
                      className="tech-tag"
                      data-animate="zoom-in"
                      style={{ animationDelay: `${index * 0.2 + techIndex * 0.1}s` }}
                    >
                      {tech}
                    </span>
                  ))}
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