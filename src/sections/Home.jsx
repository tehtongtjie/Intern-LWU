import React, { useState, useEffect } from "react";
import "./Home.css";

import Hero from "../sections/Hero.jsx";
import Programs from "../sections/Programs.jsx";
import ProductsServices from "../sections/ProductsServices.jsx";
import About from "../sections/About.jsx";
import VisionMission from "../sections/VisionMission.jsx";
import Testimonials from "../sections/Testimonials.jsx";

import { FaWhatsapp } from "react-icons/fa";
import { FiArrowUp } from "react-icons/fi";

const Home = ({ setActivePage }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    if (setActivePage) setActivePage("home");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="home-wrapper animate-fade">
      <Hero setActivePage={setActivePage} />
      <Programs />
      <ProductsServices />
      <About />
      <VisionMission />
      <Testimonials />

      <div className="floating-actions-container">
        <a
          href="https://wa.me/6281234567890?text=Halo%20LWU,%20saya%20tertarik%20untuk%20konsultasi%20program%20belajar."
          target="_blank"
          rel="noopener noreferrer"
          className="floating-btn whatsapp-btn"
          aria-label="Chat via WhatsApp"
        >
          <FaWhatsapp />
        </a>

        <button
          className={`floating-btn scroll-top-btn ${showScrollTop ? "visible" : ""}`}
          onClick={scrollToTop}
          aria-label="Scroll to top"
        >
          <FiArrowUp />
        </button>
      </div>
    </div>
  );
};

export default Home;