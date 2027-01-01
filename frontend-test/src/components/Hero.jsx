import { Sparkles, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container">
        {/* Левый блок */}
        <div className="hero-content">
          <div className="status-badge hero-enter" style={{ animationDelay: '0.05s' }}>
            <Sparkles size={14} className="badge-icon badge-sparkle" />
            <span>Open to projects</span>
          </div>

          <h1 className="hero-title hero-enter" style={{ animationDelay: '0.15s' }}>
            Hello, I'm <br className="title-br" />
            <span className="gradient-text">Bekbolot</span>{' '}
            <span className="wave-emoji">👋</span>
          </h1>

          <p className="hero-subtitle hero-enter" style={{ animationDelay: '0.25s' }}>
            Student | Web-Developer | MIS
          </p>

          <p className="hero-description hero-enter" style={{ animationDelay: '0.35s' }}>
            Создаю современные веб-приложения и изучаю новые технологии каждый день. Увлечен программированием и дизайном.
          </p>

          <div className="hero-buttons hero-enter" style={{ animationDelay: '0.45s' }}>
            <a href="#projects" className="btn btn-primary">My Projects</a>
            <a href="#contact" className="btn btn-secondary">Contact</a>
          </div>

          <div className="social-icons hero-enter" style={{ animationDelay: '0.55s' }}>
            <a
              href="https://github.com/BekaDev005"
              target="_blank"
              rel="noreferrer"
              className="social-circle-btn"
              aria-label="GitHub"
            >
              <FaGithub size={18} />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="social-circle-btn"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={18} />
            </a>

            <a
              href="mailto:bekbolot@example.com"
              className="social-circle-btn"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* Правый блок */}
        <div className="hero-avatar-wrapper hero-enter" style={{ animationDelay: '0.3s' }}>
          <div className="avatar-glow-ring">
            <div className="avatar-inner-circle">
              <div className="avatar-3d-placeholder">
                <svg viewBox="0 0 100 100" fill="currentColor" className="avatar-svg">
                  <path d="M50 22 C 38 22, 30 31, 30 43 C 30 53, 38 61, 50 61 C 62 61, 70 53, 70 43 C 70 31, 62 22, 50 22 Z M25 80 C 25 68, 35 65, 50 65 C 65 65, 75 68, 75 80 Z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;