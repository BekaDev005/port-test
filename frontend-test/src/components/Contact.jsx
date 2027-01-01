import { useState, useEffect, useRef } from 'react';
import { Sparkles, Mail, Phone, MapPin, Send, Copy, Check, CheckCircle2 } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';

const Contact = () => {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    // Имитация отправки (здесь можно подключить ваш API /api/contact или EmailJS)
    setTimeout(() => {
      console.log('Отправленные данные:', formData);
      setIsSending(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 600);
  };

  return (
    <section id="contact" className="contact-section" ref={sectionRef}>
      <div className="container">
        {/* Поочередно выходящий заголовок секции */}
        <div className="contact-header">
          <div
            className="contact-badge reveal-on-scroll fade-up"
            style={{ transitionDelay: '0s' }}
          >
            <Sparkles size={14} className="badge-sparkle" />
            <span>Свяжитесь со мной</span>
          </div>
          <h2
            className="contact-title reveal-on-scroll title-reveal"
            style={{ transitionDelay: '0.1s' }}
          >
            Контакты
          </h2>
          <p
            className="contact-subtitle reveal-on-scroll fade-up"
            style={{ transitionDelay: '0.2s' }}
          >
            Свяжитесь со мной для обсуждения проектов или сотрудничества
          </p>
        </div>

        {/* Двухколоночная сетка */}
        <div className="contact-grid">
          {/* Левая колонка: Информация и социальные сети */}
          <div className="contact-info-column">
            <h3
              className="contact-column-title reveal-on-scroll fade-up"
              style={{ transitionDelay: '0.15s' }}
            >
              Свяжитесь со мной
            </h3>

            <div className="contact-cards-list">
              {/* Email */}
              <div
                className="contact-info-card reveal-on-scroll slide-left"
                style={{ transitionDelay: '0.2s' }}
              >
                <div className="info-icon-box icon-email">
                  <Mail size={22} color="#ffffff" />
                </div>
                <div className="info-text">
                  <span className="info-label">Email</span>
                  <a href="mailto:bekbolot@example.com" className="info-value">
                    bekbolot@example.com
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('bekbolot@example.com', 'email')}
                  className="copy-btn"
                  title="Скопировать Email"
                >
                  {copiedField === 'email' ? (
                    <Check size={16} color="#10b981" />
                  ) : (
                    <Copy size={16} />
                  )}
                </button>
              </div>

              {/* Телефон */}
              <div
                className="contact-info-card reveal-on-scroll slide-left"
                style={{ transitionDelay: '0.3s' }}
              >
                <div className="info-icon-box icon-phone">
                  <Phone size={22} color="#ffffff" />
                </div>
                <div className="info-text">
                  <span className="info-label">Телефон</span>
                  <a href="tel:+996555123456" className="info-value">
                    +996 555 123 456
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('+996555123456', 'phone')}
                  className="copy-btn"
                  title="Скопировать номер"
                >
                  {copiedField === 'phone' ? (
                    <Check size={16} color="#10b981" />
                  ) : (
                    <Copy size={16} />
                  )}
                </button>
              </div>

              {/* Местоположение */}
              <div
                className="contact-info-card reveal-on-scroll slide-left"
                style={{ transitionDelay: '0.4s' }}
              >
                <div className="info-icon-box icon-location">
                  <MapPin size={22} color="#ffffff" />
                </div>
                <div className="info-text">
                  <span className="info-label">Местоположение</span>
                  <span className="info-value">Бишкек, Кыргызстан</span>
                </div>
              </div>
            </div>

            {/* Социальные сети */}
            <div
              className="social-section reveal-on-scroll fade-up"
              style={{ transitionDelay: '0.45s' }}
            >
              <h4 className="social-heading">Социальные сети</h4>
              <div className="contact-social-icons">
                <a
                  href="https://github.com/BekaDev005"
                  target="_blank"
                  rel="noreferrer"
                  className="social-square-btn social-github"
                  aria-label="GitHub"
                >
                  <FaGithub size={20} />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="social-square-btn social-linkedin"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={20} />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="social-square-btn social-instagram"
                  aria-label="Instagram"
                >
                  <FaInstagram size={20} />
                </a>
                <a
                  href="mailto:bekbolot@example.com"
                  className="social-square-btn social-mail"
                  aria-label="Email"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Правая колонка: Форма отправки сообщения */}
          <div
            className="contact-form-card reveal-on-scroll slide-right"
            style={{ transitionDelay: '0.25s' }}
          >
            <h3 className="form-title">Отправить сообщение</h3>

            {submitted && (
              <div className="form-success-msg animate-pop-in">
                <CheckCircle2 size={18} />
                <span>Ваше сообщение успешно отправлено!</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Имя
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ваше имя"
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Сообщение
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Ваше сообщение..."
                  required
                  className="form-textarea"
                ></textarea>
              </div>

              <button
                type="submit"
                className={`btn-submit ${isSending ? 'is-sending' : ''}`}
                disabled={isSending}
              >
                <span>{isSending ? 'Отправка...' : 'Отправить сообщение'}</span>
                <Send size={16} className="send-icon" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;