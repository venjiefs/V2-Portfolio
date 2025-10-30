import React, { useEffect } from "react";
import image from "../assets/Venjie.png";
import "../styles/about.css";
import "../styles/base.css";

function About() {
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-up, .slide-in-left, .slide-in-right");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.15 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="fade-up">
      <div className="about-container container">
        <div className="slide-in-left">
          <img className="about-img" src={image} alt="Venjie Fundal portrait" loading="lazy" />
        </div>
        <div className="about-right-section slide-in-right">
          <div className="about-content fade-up">
            <span className="section-tag">About Me</span>
            <h2 className="section-title">Venjie Fundal</h2>
            <p className="about-text">
              A <strong>3rd-year IT student</strong> passionate about{" "}
              <span className="highlight">web development</span> and problem-solving. I enjoy
              building interactive web applications and exploring new technologies.
            </p>
            <p className="about-text">
              Currently, I actively seek hands-on experience through personal projects, coding
              challenges, and collaborations — always pushing myself to learn and adapt in this
              fast-evolving field. My goal is to blend logic and creativity to develop efficient,
              real-world applications that make an impact.
            </p>
          </div>
          <section className="fade-up">
            <h3>Education</h3>
            <ul>
              <li>
                <span className="highlight">
                  Bachelor of Science in Information Technology (BSIT)
                </span>
              </li>
              <li>
                <span className="highlight">Western Institute of Technology</span>, Iloilo,
                Philippines (2023 - 2027 [Expected])
              </li>
              <li>
                <span className="highlight">Relevant Courses:</span> Integrative Programming, Data
                Science, Networking
              </li>
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}

export default About;
