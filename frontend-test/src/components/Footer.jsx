
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="footer-section">
      <div className="container">
        {/* Сетка из 3 колонок */}
        <div className="footer-grid">
          {/* Колонка 1: Имя, роль и описание */}
          <div className="footer-col">
            <h3 className="footer-logo">Бекболот</h3>
            <p className="footer-subtitle">Student | Web Developer | MIS</p>
            <p className="footer-desc">
              Создаю современные веб-приложения и изучаю новые технологии.
            </p>
          </div>

          {/* Колонка 2: Быстрые ссылки */}
          <div className="footer-col">
            <h4 className="footer-title">Быстрые ссылки</h4>
            <ul className="footer-links">
              <li><a href="#about">Обо мне</a></li>
              <li><a href="#projects">Проекты</a></li>
              <li><a href="#blog">Блог</a></li>
              <li><a href="#contact">Контакты</a></li>
            </ul>
          </div>

          {/* Колонка 3: Контакты */}
          <div className="footer-col">
            <h4 className="footer-title">Свяжитесь со мной</h4>
            <div className="footer-contacts">
              <p>Бишкек, Кыргызстан</p>
              <a href="mailto:bekbolot@example.com">bekbolot@example.com</a>
              <a href="tel:+996555123456">+996 555 123 456</a>
            </div>
          </div>
        </div>

        {/* Нижняя панель с подписью и кнопкой наверх */}
        <div className="footer-bottom">
          <p className="copyright-text">
            Сделано с <span className="heart-icon">❤️</span> в 2026
          </p>

          <button
            onClick={scrollToTop}
            className="scroll-top-btn"
            title="Наверх"
            aria-label="Вернуться наверх"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;