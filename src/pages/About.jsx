import React from "react";
// import "./About.css";

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          A frontend developer focused on clean, modern & responsive UI.
        </p>

        <div className="about-card">
          <h3 className="about-heading">Frontend Developer</h3>

          <p className="about-paragraph">
            I’m a frontend developer who enjoys turning ideas into smooth,
            user-friendly web interfaces. I work mainly with{" "}
            <span className="accent">HTML</span>,{" "}
            <span className="accent">CSS</span> and{" "}
            <span className="accent">JavaScript / React</span>, focusing on
            responsive layouts, reusable components and good user experience.
          </p>

          <p className="about-paragraph">
            I like writing clean, structured code, paying attention to details
            like spacing, typography and small animations to make the UI feel
            polished and professional.
          </p>

          <div className="about-highlight-chips">
            <span className="about-chip">Responsive Design</span>
            <span className="about-chip">Component-Based UI</span>
            <span className="about-chip">Clean & Modern Layouts</span>
            <span className="about-chip">Performance Focused</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
