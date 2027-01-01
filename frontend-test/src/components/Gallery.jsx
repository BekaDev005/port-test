import { useEffect, useRef } from 'react';
import { Sparkles, Palette, Laptop, LayoutGrid, Star, Target } from 'lucide-react';

const galleryItems = [
  {
    id: 1,
    title: 'Дизайн & Творчество',
    icon: Palette,
    bg: 'linear-gradient(135deg, #ff2a7a 0%, #f43f5e 50%, #e11d48 100%)',
    isLarge: true,
  },
  {
    id: 2,
    title: 'Веб-разработка',
    icon: Laptop,
    bg: 'linear-gradient(135deg, #00a2ff 0%, #0284c7 100%)',
    isLarge: false,
  },
  {
    id: 3,
    title: 'Интерфейсы',
    icon: LayoutGrid,
    bg: 'linear-gradient(135deg, #a855f7 0%, #d946ef 100%)',
    isLarge: false,
  },
  {
    id: 4,
    title: 'Достижения',
    icon: Star,
    bg: 'linear-gradient(135deg, #f97316 0%, #eab308 100%)',
    isLarge: false,
  },
  {
    id: 5,
    title: 'Цели & Проекты',
    icon: Target,
    bg: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    isLarge: false,
  },
];

const Gallery = () => {
  const sectionRef = useRef(null);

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

  return (
    <section id="gallery" className="gallery-section" ref={sectionRef}>
      <div className="container">
        <div className="gallery-header">
          <div
            className="gallery-badge reveal-on-scroll fade-up"
            style={{ transitionDelay: '0s' }}
          >
            <Sparkles size={14} className="badge-sparkle" />
            <span>Мои работы</span>
          </div>
          <h2
            className="gallery-title reveal-on-scroll title-reveal"
            style={{ transitionDelay: '0.1s' }}
          >
            Галерея
          </h2>
          <p
            className="gallery-subtitle reveal-on-scroll fade-up"
            style={{ transitionDelay: '0.2s' }}
          >
            Моменты из моей работы и творческие проекты
          </p>
        </div>

        <div className="gallery-bento-grid">
          {galleryItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.id}
                className={`gallery-card reveal-on-scroll scale-up ${item.isLarge ? 'card-large' : ''}`}
                style={{
                  background: item.bg,
                  transitionDelay: `${index * 0.1}s`,
                }}
              >
                <div className="gallery-icon-wrapper">
                  <IconComponent size={item.isLarge ? 56 : 42} color="#ffffff" />
                </div>
                <span className="gallery-card-caption">{item.title}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Gallery;