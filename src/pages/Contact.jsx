import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your form submission logic here
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <h2 className="section-title" data-animate="fade-in-up">Get In Touch</h2>
        <p className="section-subtitle" data-animate="fade-in-up">
          Let's work together on your next project
        </p>
        
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item" data-animate="slide-in-left">
              <div className="contact-icon">📧</div>
              <div>
                <h4>Email</h4>
                <p>balagopalsalapakshi472@gmail.com</p>
              </div>
            </div>
            
            <div className="contact-item" data-animate="slide-in-left" style={{ animationDelay: '0.1s' }}>
              <div className="contact-icon">📱</div>
              <div>
                <h4>Phone</h4>
                <p>+91 8688931663</p>
              </div>
            </div>
            
            <div className="contact-item" data-animate="slide-in-left" style={{ animationDelay: '0.2s' }}>
              <div className="contact-icon">📍</div>
              <div>
                <h4>Location</h4>
                <p>Hyderabad, Telangana, India</p>
              </div>
            </div>
            
            <div className="social-links">
              <a href="https://github.com/Balagopal3" className="social-link" data-animate="bounce">GitHub</a>
              <a href="https://www.linkedin.com/in/balagopal-salapakshi/" className="social-link" data-animate="bounce" style={{ animationDelay: '0.1s' }}>LinkedIn</a>
          
              
            </div>
          </div>
          
          <form className="contact-form" onSubmit={handleSubmit} data-animate="slide-in-right">
            <div className="form-group" data-animate="fade-in-up">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group" data-animate="fade-in-up" style={{ animationDelay: '0.1s' }}>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group" data-animate="fade-in-up" style={{ animationDelay: '0.2s' }}>
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group" data-animate="fade-in-up" style={{ animationDelay: '0.3s' }}>
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            
            <button type="submit" className="submit-btn" data-animate="pulse">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;