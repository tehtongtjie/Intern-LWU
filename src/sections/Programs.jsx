import React from "react";
import "./Programs.css";
import {
  FaGraduationCap,
  FaComments,
  FaBriefcase,
  FaRocket,
} from "react-icons/fa";

const programs = [
  {
    icon: <FaGraduationCap />,
    className: "bg-ielts",
    title: "IELTS Preparation",
    description:
      "Persiapan intensif IELTS untuk kebutuhan beasiswa, studi lanjut, dan karier internasional.",
  },
  {
    icon: <FaComments />,
    className: "bg-general",
    title: "General English",
    description:
      "Tingkatkan kemampuan speaking, listening, reading, dan writing untuk komunikasi sehari-hari.",
  },
  {
    icon: <FaBriefcase />,
    className: "bg-business",
    title: "Business English",
    description:
      "Kuasai presentasi bisnis, meeting profesional, negosiasi, dan email formal berbahasa Inggris.",
  },
  {
    icon: <FaRocket />,
    className: "bg-dev",
    title: "Self Development",
    description:
      "Kembangkan soft skill, public speaking, leadership, dan personal branding untuk masa depan.",
  },
];

const Programs = () => {
  return (
    <section className="programs-section" id="programs">
      <div className="section-header">
        <span className="section-tag">What We Offer</span>

        <h2>
          Transform Your Future Through <br />
          <span>Premium Learning Programs</span>
        </h2>

        <p className="section-desc">
          Program pembelajaran yang dirancang untuk membantu Anda meningkatkan
          kemampuan bahasa Inggris dan pengembangan diri secara profesional.
        </p>
      </div>

      <div className="grid-programs">
        {programs.map((program, index) => (
          <div className="card-program" key={index}>
            <div className={`icon-wrapper ${program.className}`}>
              {program.icon}
            </div>

            <h3>{program.title}</h3>

            <p>{program.description}</p>

            <button className="program-btn">Learn More</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Programs;