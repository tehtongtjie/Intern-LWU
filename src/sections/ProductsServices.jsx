import React from "react";
import "./ProductsServices.css";
import { FiUsers, FiCpu, FiClock, FiShield } from "react-icons/fi";

const ProductsServices = () => {
  const benefits = [
    {
      title: "Expert Mentors",
      desc: "Bimbingan langsung oleh mentor tepercaya dan berpengalaman yang fokus pada perkembangan personal Anda.",
      icon: <FiUsers />,
      badge: "Professional",
    },
    {
      title: "Adaptive Learning",
      desc: "Kurikulum interaktif yang dirancang khusus untuk menyesuaikan dengan kapabilitas dan ritme belajar unik Anda.",
      icon: <FiCpu />,
      badge: "Modern Tech",
    },
    {
      title: "Flexible Scheduling",
      desc: "Sistem pengaturan waktu kelas yang fleksibel untuk mendukung produktivitas aktivitas harian Anda.",
      icon: <FiClock />,
      badge: "Time Saving",
    },
    {
      title: "Guaranteed Growth",
      desc: "Metode pembelajaran berbasis hasil nyata dengan evaluasi berkala untuk memastikan target Anda tercapai.",
      icon: <FiShield />,
      badge: "Result Oriented",
    },
  ];

  return (
    <section className="services-section" id="services">
      <div className="services-glow"></div>

      <div className="services-header">
        <span className="services-tag">Why Choose Us</span>

        <h2>
          Designed for Your <br />
          <span>Ultimate Progress</span>
        </h2>

        <p className="services-sub">
          Lebor dari sekadar tempat belajar, kami menyediakan ekosistem terbaik
          untuk mempercepat penguasaan keahlian Anda secara profesional.
        </p>
      </div>

      <div className="services-grid">
        {benefits.map((item, index) => (
          <div key={index} className="service-card">
            <div className="card-top-row">
              <div className="service-icon">{item.icon}</div>
              <span className="service-badge">{item.badge}</span>
            </div>

            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductsServices;