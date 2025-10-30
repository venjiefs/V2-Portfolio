import React from "react";
import githubLogo from "../assets/github-logo.png";
import facebookLogo from "../assets/facebook-logo.png";
import "../styles/footer.css";
import "../styles/base.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer">
      <div className="footer-container">
        <div className="footer-col">
          <h2 className="footer-name">Venjie Fundal</h2>
          <p className="footer-about">Fullstack Developer</p>
          <div className="footer-socials">
            <a
              href="https://web.facebook.com/venjie.fundal.2024/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
            >
              <img
                src={facebookLogo}
                alt="Facebook"
                className="footer-social-img"
              />
            </a>
            <a
              href="https://github.com/venjiefs"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
            >
              <img
                src={githubLogo}
                alt="GitHub"
                className="footer-social-img"
              />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h3 className="quick-link-title">Quick Links</h3>
          <ul className="quick-link-list">
            <li className="quick-link-item"><a href="#hero" className="quick-link">Back to Top</a></li>
            <li className="quick-link-item"><a href="#about" className="quick-link">About</a></li>
            <li className="quick-link-item"><a href="#skills" className="quick-link">Skills</a></li>
            <li className="quick-link-item"><a href="#tech" className="quick-link">Tech Stack</a></li>
            <li className="quick-link-item"><a href="#projects" className="quick-link">Projects</a></li>
            <li className="quick-link-item"><a href="#contact" className="quick-link">Contact</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} <strong>Venjie Fundal</strong>. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
