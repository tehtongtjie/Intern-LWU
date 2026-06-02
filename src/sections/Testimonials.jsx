import React from "react";
import "./Testimonials.css";
import { FiStar } from "react-icons/fi";

const testimonials = [
  {
    name: "Ahmad Rifai",
    role: "Awardee Beasiswa LPDP",
    achievement: "IELTS Score: 7.5",
    comment: "“Metode pendekatan personal di LWU benar-benar mengubah cara saya belajar. Materi IELTS Preparation yang intensif dan fleksibilitas waktunya sangat membantu saya mencapai target dalam waktu 2 bulan.”",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
  },
  {
    name: "Sarah Utami",
    role: "Corporate Communication Specialist",
    achievement: "Business English Alumna",
    comment: "“Seksi Business English-nya luar biasa praktis. Sekarang saya jauh lebih percaya diri saat memimpin meeting menggunakan bahasa Inggris dan melakukan negosiasi dengan klien internasional.”",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
  },
  {
    name: "Dimas Anggara",
    role: "Mahasiswa Universitas Mataram",
    achievement: "General English Student",
    comment: "“Dari yang awalnya gugup setengah mati buat ngomong bahasa Inggris, mentor di LWU membimbing saya pelan-pelan lewat ekosistem yang sangat inklusif. Sangat direkomendasikan!”",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop",
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials-section" id="testimonials">
      <div className="testimonials-glow"></div>

      <div className="testimonials-header">
        <span className="section-tag">Social Proof</span>
        <h2>
          Real Stories From <br />
          <span>Our Successful Learners</span>
        </h2>
        <p className="testimonials-sub">
          Dengarkan langsung cerita perjalanan mereka yang telah berhasil meruntuhkan 
          batasan diri dan mencapai impian globalnya bersama kami.
        </p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item, index) => (
          <div key={index} className="testimonial-card">
            <div className="card-rating-row">
              {[...Array(5)].map((_, i) => (
                <FiStar key={i} className="star-icon-filled" />
              ))}
            </div>

            <p className="testimonial-text">{item.comment}</p>

            <div className="testimonial-user-profile">
              <div className="user-avatar-wrapper">
                <img src={item.avatar} alt={item.name} className="user-avatar" />
              </div>
              <div className="user-info">
                <h4>{item.name}</h4>
                <span className="user-role">{item.role}</span>
                <span className="user-achievement">{item.achievement}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;