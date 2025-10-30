import succorSample from "../assets/succor.png";
import todosSample from "../assets/todos.png";
import challenge1Sample from "../assets/UIchallenge1.png";
import challenge2Sample from "../assets/matetracker.png";
import emergencySample from "../assets/emergo.png";
import "../styles/projects.css";

function ProjectCard({ image, title, description, tags, demoUrl, codeUrl }) {
  return (
    <div className="project-card">
      <div className="project-img-container">
        <img className="project-img" src={image} alt={title} />
      </div>
      <div className="project-card-content">
        <h3 className="project-card-title">{title}</h3>
        <p className="project-card-description">{description}</p>
        <div className="project-tags">
          {tags.map((tag, i) => (
            <span key={i} className="tag">{tag}</span>
          ))}
        </div>
        <div className="project-actions">
          <a href={demoUrl} className="project-btn btn-primary" target="_blank" rel="noopener noreferrer">
            Live Demo
          </a>
          {codeUrl && (
            <a href={codeUrl} className="project-btn btn-outline" target="_blank" rel="noopener noreferrer">
              View Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const projects = [
    {
      image: succorSample,
      title: "Succor",
      description: "A website that helps you plan your future.",
      tags: ["Java", "Spring Boot", "WebSocket"],
      demoUrl: "https://www.figma.com/design/hV2AFXr9V9IM6huJhyaBYA/Succor",
    },
    {
      image: todosSample,
      title: "Awesome Todos",
      description: "A simple and intuitive web app for managing daily tasks.",
      tags: ["React", "Node.js", "MongoDB"],
      demoUrl: "https://awesometodoappvenj.onrender.com",
      codeUrl: "https://github.com/yourusername/awesome-todos",
    },
    {
      image: challenge1Sample,
      title: "UI Challenge #1",
      description: "A creative UI/UX layout built in Figma.",
      tags: ["Figma", "UI Design"],
      demoUrl: "https://www.figma.com/design/NBZ27WYeBKQ12LMU5rNA8O/VenjieFundal_UIChallenge1",
    },
    {
      image: challenge2Sample,
      title: "UI Challenge #2",
      description: "An interactive prototype showing UI/UX concepts.",
      tags: ["Figma", "Prototyping"],
      demoUrl: "https://www.figma.com/proto/KDYFXo6TNgJ8vrKgyXSzzc/Untitled",
    },
    {
      image: emergencySample,
      title: "EmerGo",
      description: "An emergency response app for quick access to help and services.",
      tags: ["Figma", "Accessibility", "Mobile UI"],
      demoUrl: "https://www.figma.com/proto/K0IurhbIFm1u8aljUeozdH/Emergency-Call",
    },
  ];

  return (
    <section id="projects">
      <h2 className="section-title">My Projects</h2>
      <p className="section-subtitle">Some of my works that highlight my skills and creativity.</p>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <ProjectCard key={i} {...p} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
