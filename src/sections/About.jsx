import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-glow"></div>

      <div className="about-container">
        <div className="about-content">
          <span className="section-tag">About LWU</span>
          <h2>
            Empowering Minds, <br />
            <span>Elevating Futures.</span>
          </h2>
          <p className="about-lead">
            <strong>Learning With Us (LWU)</strong> hadir sebagai mitra strategis dalam
            pengembangan kompetensi bahasa Inggris dan karakter diri. Kami berkomitmen
            menyediakan ekosistem belajar yang adaptif, aplikatif, dan berorientasi pada hasil nyata.
          </p>
          <p className="about-subtext">
            Fokus utama kami adalah memberikan pelatihan intensif melalui pendekatan personal,
            sehingga setiap individu dapat berkembang secara optimal sesuai dengan kapabilitas unik
            mereka dalam waktu yang relatif singkat.
          </p>
        </div>

        <div className="about-stats-grid">
          <div className="stat-card">
            <span className="stat-number">1k+</span>
            <span className="stat-label">Students Achieved Goals</span>
          </div>

          <div className="stat-card accent-card">
            <span className="stat-number">4</span>
            <span className="stat-label">Core Learning Pillars</span>
          </div>

          <div className="stat-card large-card">
            <span className="stat-number">~3 mo</span>
            <span className="stat-label">Average Target Time to Mastery</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;