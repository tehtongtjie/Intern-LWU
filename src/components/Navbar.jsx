import React, { useState } from "react";
import "./Navbar.css";
import LogoImg from "../assets/Logo.png";

const Navbar = ({ activePage, setActivePage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: "home", label: "Home", isSection: false },
    { id: "programs", label: "Programs", isSection: true },
    { id: "services", label: "Why Us", isSection: true },
    { id: "about", label: "About", isSection: true },
    { id: "vision-mission", label: "Vision & Mission", isSection: true },
    { id: "testimonials", label: "Testimonials", isSection: true },
  ];

  const handleNavClick = (item) => {
    setIsOpen(false);

    if (item.isSection) {
      setActivePage(item.id);

      setTimeout(() => {
        const element = document.getElementById(item.id);
        if (element) {
          const navbarOffset = 80;
          const elementPosition = element.getBoundingClientRect().top + window.scrollY;
          const offsetPosition = elementPosition - navbarOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          });
        }
      }, 120);
    } else {
      setActivePage("home");
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div
          className="nav-logo-wrapper"
          onClick={() => handleNavClick({ id: "home", isSection: false })}
        >
          <img src={LogoImg} alt="Learning With Us" className="nav-logo-img" />
          <div className="nav-logo-text">
            Learning <span>With Us</span>
          </div>
        </div>

        <button
          className={`nav-toggle ${isOpen ? "open" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Navigation"
        >
          <span className="hamburger-bar"></span>
          <span className="hamburger-bar"></span>
          <span className="hamburger-bar"></span>
        </button>

        <ul className={`nav-menu ${isOpen ? "active" : ""}`}>
          {menuItems.map((item) => (
            <li key={item.id} className="nav-item">
              <button
                onClick={() => handleNavClick(item)}
                className={`nav-btn ${activePage === item.id ? "active" : ""}`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;