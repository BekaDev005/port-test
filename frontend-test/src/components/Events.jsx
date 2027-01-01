import { useEffect, useRef } from 'react';
import { Sparkles, MapPin, Users } from 'lucide-react';

const eventsData = [
  {
    id: 1,
    year: '2024',
    yearBg: '#c084fc',
    role: 'Организатор',
    title: 'KültürFest',
    description: 'Крупнейший культурный фестиваль, объединивший более 500 участников и 20 различных культур',
    location: 'Бишкек',
    count: '500+',
    dotColor: '#c084fc',
    glowColor: 'rgba(216, 180, 254, 0.35)',
    side: 'left',
  },
  {
    id: 2,
    year: '2023',
    yearBg: '#00a2ff',
    role: 'Спикер',
    title: 'Tech Meetup',
    description: 'Выступление на тему "Современные подходы к веб-разработке" перед аудиторией разработчиков',
    location: 'Онлайн',
    count: '150+',
    dotColor: '#00a2ff',
    glowColor: 'rgba(56, 189, 248, 0.35)',
    side: 'right',
  },
  {
    id: 3,
    year: '2023',
    yearBg: '#10b981',
    role: 'Участник',
    title: 'Hackathon 2023',
    description: 'Разработка социального приложения для студентов за 48 часов. Заняли 2-е место',
    location: 'Бишкек',
    count: '200+',
    dotColor: '#10b981',
    glowColor: 'rgba(52, 211, 153, 0.35)',
    side: 'left',
  },
  {
    id: 4,
    year: '2022',
    yearBg: '#ff5722',
    role: 'Преподаватель',
    title: 'Code Workshop',
    description: 'Проведение воркшопа по основам веб-разработки для начинающих программистов',
    location: 'Бишкек',
    count: '50+',
    dotColor: '#ff5722',
    glowColor: 'rgba(255, 138, 101, 0.35)',
    side: 'right',
  },
];

const Events = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    const items = sectionRef.current?.querySelectorAll('.reveal-on-scroll');
    items?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="events" className="events-section" ref={sectionRef}>
      <div className="container">
        <div className="events-header">
          <div
            className="events-badge reveal-on-scroll fade-up"
            style={{ transitionDelay: "0s" }}
          >
            <Sparkles size={14} className="badge-sparkle" />
            <span>Моя активность</span>
          </div>
          <h2
            className="events-title reveal-on-scroll title-reveal"
            style={{ transitionDelay: "0.1s" }}
          >
            Мероприятия
          </h2>
          <p
            className="events-subtitle reveal-on-scroll fade-up"
            style={{ transitionDelay: "0.2s" }}
          >
            События и мероприятия, в которых я принимал участие
          </p>
        </div>

        <div className="timeline-container">
          <div className="timeline-line"></div>

          {eventsData.map((item, index) => (
            <div
              key={item.id}
              className={`timeline-item timeline-item-${item.side} reveal-on-scroll slide-${item.side}`}
              style={{ transitionDelay: `${index * 0.12}s` }}
            >
              <div
                className="timeline-dot"
                style={{
                  backgroundColor: item.dotColor,
                  boxShadow: `0 0 0 4px #ffffff, 0 0 14px ${item.dotColor}`,
                }}
              ></div>

              <div
                className="event-card"
                style={{
                  background: `radial-gradient(circle at top right, ${item.glowColor} 0%, #ffffff 55%)`,
                }}
              >
                <div className="event-badges">
                  <span
                    className="badge-year"
                    style={{ backgroundColor: item.yearBg }}
                  >
                    {item.year}
                  </span>
                  <span className="badge-role">{item.role}</span>
                </div>

                <h3 className="event-card-title">{item.title}</h3>
                <p className="event-card-desc">{item.description}</p>

                <div className="event-card-meta">
                  <span className="meta-item">
                    <MapPin size={15} />
                    {item.location}
                  </span>
                  <span className="meta-item">
                    <Users size={15} />
                    {item.count}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;