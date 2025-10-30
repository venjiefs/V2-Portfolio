import { useEffect } from "react";
import figmaLogo from "../assets/figma-logo.png";
import expressLogo from "../assets/express-logo.png";
import mongodbLogo from "../assets/mongodb-logo.png";
import reactLogo from "../assets/react-logo.png";
import nodeLogo from "../assets/node-logo.png";
import javaLogo from "../assets/java-logo.png";
import "../styles/tech.css";
import "../styles/base.css";

function TechCard({ image, name }) {
  return (
    <div className="tech-card">
      <img className="tech-img" src={image} alt={name} />
      <span className="tech-name">{name}</span>
    </div>
  );
}

function Tech() {
  const techs = [
    { image: reactLogo, name: "React" },
    { image: nodeLogo, name: "Node.js" },
    { image: expressLogo, name: "Express" },
    { image: javaLogo, name: "Java" },
    { image: mongodbLogo, name: "MongoDB" },
    { image: figmaLogo, name: "Figma" },
  ];

  useEffect(() => {
    const cards = document.querySelectorAll(".tech-card");
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) setTimeout(() => e.target.classList.add("show"), i * 100);
      });
    });
    cards.forEach((c) => obs.observe(c));
    return () => cards.forEach((c) => obs.unobserve(c));
  }, []);

  return (
    <section id="tech">
      <div className="tech-container">
        <h2 className="tech-title">Tech Stack</h2>
        <p className="tech-description">
          Technologies I use to build and design my projects.
        </p>
        <div className="tech-grid">
          {techs.map((t, i) => (
            <TechCard key={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Tech;
