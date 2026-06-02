import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h3>
            Learning <span>With Us</span>
          </h3>
          <p>
            Empowering learners through English education,
            professional development, and lifelong learning.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#vision-mission">Vision & Mission</a>
          <a href="#programs">Programs</a>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <p>learningwithus@email.com</p>
          <p>+62 812-3456-7890</p>
          <p>Indonesia</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Learning With Us. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;