import "../styles/hero.css";

function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-container container">
        <div className="hero-content">
          <span className="hero-badge">IT Enthusiast</span>
          <h1 className="hero-title">
            Hi, I'm <span className="hero-name">Venjie Fundal</span>
          </h1>
          <h2 className="hero-subtitle">Web & App Developer</h2>
          <div className="hero-text">
            <p>
              Hi, I'm Venjie, a third-year IT student passionate about creating
              innovative tech solutions. I specialize in{" "}
              <span className="highlight">Java</span> and{" "}
              <span className="highlight">Web Development</span> using{" "}
              <span className="highlight">HTML</span>,{" "}
              <span className="highlight">JavaScript</span>, and{" "}
              <span className="highlight">React</span>.
            </p>
            <p>Welcome to my portfolio!</p>
          </div>
          <div className="hero-cta">
            <a href="#projects" className="cta-button primary">
              View My Work
            </a>
            <a href="#about" className="cta-button secondary">
              Learn About Me
            </a>
          </div>
        </div>
        <div className="hero-scroll-indicator" aria-label="Scroll down indicator">
          <span>Scroll Down</span>
          <div className="scroll-arrow"></div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
