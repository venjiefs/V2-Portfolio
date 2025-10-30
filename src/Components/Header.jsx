import { useState, useEffect } from "react";
import "../styles/header.css";
import "../styles/base.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  return (
    <header id="header">
      <div className="header-container container">
        <h2 className="header-name title">Venjie Fundal</h2>
        <nav className={`nav-section ${menuOpen ? "active" : ""}`}>
          <a href="#hero" className="nav-link text" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" className="nav-link text" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#skills" className="nav-link text" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#tech" className="nav-link text" onClick={() => setMenuOpen(false)}>Tech Stack</a>
          <a href="#projects" className="nav-link text" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#contact" className="nav-link text" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <div className="header-actions">
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? "🌙" : "☀️"}
          </button>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
