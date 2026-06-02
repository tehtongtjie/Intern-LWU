import React from "react";
import "./Hero.css";

const Hero = ({ setActivePage }) => {
  const scrollToSection = (id) => {
    if (setActivePage) setActivePage("home");

    const element = document.getElementById(id);
    if (element) {
      const navbarOffset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navbarOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header className="hero-section">
      <div
        className="hero-bg-image"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format&fit=crop')`,
        }}
      ></div>

      <div className="hero-glow-1"></div>
      <div className="hero-glow-2"></div>

      <div className="hero-content">
        <span className="hero-badge">Welcome to Learning With Us</span>

        <h1>
          Empowering <span>1,000+ Learners</span>
          <br />
          To Reach Their Full Potential
        </h1>

        <p>
          Develop your English proficiency and professional skills through
          practical learning experiences guided by trusted mentors.
        </p>

        <div className="hero-action-box">
          <button
            className="hero-btn-primary"
            onClick={() => scrollToSection("programs")}
          >
            Explore Programs
          </button>

          <button
            className="hero-btn-secondary"
            onClick={() => scrollToSection("about")}
          >
            About Us
          </button>
        </div>
      </div>
    </header>
  );
};

export default Hero;