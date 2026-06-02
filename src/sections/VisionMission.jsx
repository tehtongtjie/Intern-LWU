import React from "react";
import "./VisionMission.css";

const VisionMission = () => {
  return (
    <section className="vm-section" id="vision-mission">
      <div className="vm-container">
        <div className="vm-vision-side">
          <span className="section-tag">Our Purpose</span>
          <h2>Visi & Misi</h2>

          <div className="vision-statement-box">
            <span className="vm-label">Visi Kami</span>
            <blockquote className="vision-text">
              "Menjadi platform pusat pembelajaran unggulan yang melahirkan talenta kreatif, adaptif, dan berdaya saing global di era transformasi pendidikan modern."
            </blockquote>
          </div>
        </div>

        <div className="vm-mission-side">
          <span className="vm-label">Misi Kami</span>

          <div className="mission-list">
            <div className="mission-item">
              <span className="mission-number">01</span>
              <div className="mission-content">
                <h4>Global-Driven Curriculum</h4>
                <p>Menyediakan program pembelajaran berkualitas tinggi yang diselaraskan secara dinamis dengan tren kebutuhan industri global.</p>
              </div>
            </div>

            <div className="mission-item">
              <span className="mission-number">02</span>
              <div className="mission-content">
                <h4>Inclusive Tech Ecosystem</h4>
                <p>Mengembangkan arsitektur platform belajar yang inklusif, adaptif, ramah pengguna, dan dapat diakses dari mana saja.</p>
              </div>
            </div>

            <div className="mission-item">
              <span className="mission-number">03</span>
              <div className="mission-content">
                <h4>Professional Synergy</h4>
                <p>Membangun jaringan ekosistem kolaborasi interaktif antara dunia praktisi profesional lintas industri dengan para pembelajar aktif.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;