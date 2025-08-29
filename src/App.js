import React, { useState } from "react";
import { IoMenu } from "react-icons/io5";
import {
  FaHome,
  FaLinkedin,
  FaTwitter,
  FaInstagram,
  FaGithub,
} from "react-icons/fa";
import { FcAbout } from "react-icons/fc";
import { MdContactPhone, MdEmail, MdLocationOn } from "react-icons/md";
import { IoMdPerson } from "react-icons/io";
import "./App.css";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to a server
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="App">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">Your Logo</div>
          <ul className={`nav-menu ${isOpen ? "active" : ""}`}>
            <li className="nav-item">
              <a href="#home" className="nav-link" onClick={closeMenu}>
                <span className="nav-icon">
                  <FaHome />
                </span>
                Home
              </a>
            </li>
            <li className="nav-item">
              <a href="#about" className="nav-link" onClick={closeMenu}>
                <span className="nav-icon">
                  <FcAbout />
                </span>
                About
              </a>
            </li>
            <li className="nav-item">
              <a href="#contact" className="nav-link" onClick={closeMenu}>
                <span className="nav-icon">
                  <MdContactPhone />
                </span>
                Contact
              </a>
            </li>
          </ul>
          <div
            className={`nav-toggle ${isOpen ? "active" : ""}`}
            onClick={toggleMenu}
          >
            <IoMenu />
          </div>
        </div>
      </nav>

      {/* Hero Section with Video Background */}
      <section id="home" className="hero-section">
        <div className="video-container">
          <video autoPlay loop muted playsInline className="video-background">
            <source src="/s.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <div className="hero-content">
          <h1>Welcome to Our Website</h1>
          <p>Experience something amazing</p>
          <button className="cta-button">Get Started</button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="section-container">
          <h2 className="section-title">About Us</h2>
          <p className="section-subtitle">Get to know our team and mission</p>

          <div className="about-content">
            <div className="about-text">
              <h3>Our Story</h3>
              <p>
                Founded in 2015, we started as a small team with a big vision:
                to create innovative solutions that make a difference. Today,
                we're a diverse group of designers, developers, and strategists
                working together to deliver exceptional experiences to our
                clients worldwide.
              </p>

              <h3>Our Mission</h3>
              <p>
                We believe in the power of technology to transform businesses
                and improve lives. Our mission is to create user-centered
                digital products that are not only beautiful but also functional
                and accessible to everyone.
              </p>

              <div className="stats-container">
                <div className="stat">
                  <h4>150+</h4>
                  <p>Projects Completed</p>
                </div>
                <div className="stat">
                  <h4>50+</h4>
                  <p>Happy Clients</p>
                </div>
                <div className="stat">
                  <h4>8+</h4>
                  <p>Years Experience</p>
                </div>
              </div>
            </div>

            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Our team working together"
              />
            </div>
          </div>

          <h3 className="team-title">Meet Our Team</h3>
          <div className="team-cards">
            <div className="team-card">
              <div className="card-image">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80"
                  alt="Team Member"
                />
              </div>
              <h4>Sarah Johnson</h4>
              <p className="role">CEO & Founder</p>
              <p>
                With over 10 years of experience in the tech industry, Sarah
                leads our vision and strategy.
              </p>
              <div className="social-links">
                <a href="#">
                  <FaLinkedin />
                </a>
                <a href="#">
                  <FaTwitter />
                </a>
                <a href="#">
                  <FaInstagram />
                </a>
              </div>
            </div>

            <div className="team-card">
              <div className="card-image">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80"
                  alt="Team Member"
                />
              </div>
              <h4>Michael Chen</h4>
              <p className="role">Lead Developer</p>
              <p>
                Michael specializes in creating robust and scalable applications
                with cutting-edge technologies.
              </p>
              <div className="social-links">
                <a href="#">
                  <FaLinkedin />
                </a>
                <a href="#">
                  <FaGithub />
                </a>
                <a href="#">
                  <FaTwitter />
                </a>
              </div>
            </div>

            <div className="team-card">
              <div className="card-image">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80"
                  alt="Team Member"
                />
              </div>
              <h4>Emily Rodriguez</h4>
              <p className="role">UX Designer</p>
              <p>
                Emily creates intuitive and beautiful user experiences that
                delight our clients and their customers.
              </p>
              <div className="social-links">
                <a href="#">
                  <FaLinkedin />
                </a>
                <a href="#">
                  <FaInstagram />
                </a>
                <a href="#">
                  <FaGithub />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="section-container">
          <h2 className="section-title">Contact Us</h2>
          <p className="section-subtitle">We'd love to hear from you</p>

          <div className="contact-content">
            <div className="contact-info">
              <h3>Get in Touch</h3>
              <p>
                Have a project in mind or just want to say hello? Reach out to
                us and we'll respond as soon as possible.
              </p>

              <div className="contact-item">
                <div className="contact-icon">
                  <MdEmail />
                </div>
                <div className="contact-details">
                  <h4>Email</h4>
                  <p>info@yourcompany.com</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <MdContactPhone />
                </div>
                <div className="contact-details">
                  <h4>Phone</h4>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <MdLocationOn />
                </div>
                <div className="contact-details">
                  <h4>Address</h4>
                  <p>123 Tech Street, Silicon Valley, CA 94301</p>
                </div>
              </div>

              <div className="social-media">
                <h4>Follow Us</h4>
                <div className="social-icons">
                  <a href="#">
                    <FaLinkedin />
                  </a>
                  <a href="#">
                    <FaTwitter />
                  </a>
                  <a href="#">
                    <FaInstagram />
                  </a>
                  <a href="#">
                    <FaGithub />
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-form">
              <h3>Send us a Message</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <div className="input-icon">
                    <IoMdPerson />
                  </div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <div className="input-icon">
                    <MdEmail />
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="submit-button">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
