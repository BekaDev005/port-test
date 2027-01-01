import { useEffect, useRef } from 'react';
import { Sparkles, Code2, Database, Palette, Terminal, Braces, LayoutGrid } from 'lucide-react';

const skillsData = [
  {
    name: 'HTML & CSS',
    progress: '85%',
    color: '#ff4500',
    iconBg: '#ff4500',
    icon: LayoutGrid,
  },
  {
    name: 'JavaScript',
    progress: '80%',
    color: '#ff9800',
    iconBg: '#ff9800',
    icon: Code2,
  },
  {
    name: 'Python',
    progress: '75%',
    color: '#00a2ff',
    iconBg: '#00a2ff',
    icon: Terminal,
  },
  {
    name: 'C#',
    progress: '70%',
    color: '#d946ef',
    iconBg: '#d946ef',
    icon: Braces,
  },
  {
    name: 'React',
    progress: '85%',
    color: '#00c6ff',
    iconBg: '#00c6ff',
    icon: Palette,
  },
  {
    name: 'SQL',
    progress: '75%',
    color: '#10b981',
    iconBg: '#10b981',
    icon: Database,
  },
];

const aboutParagraphs = [
  'Привет! Я студент, изучающий Management Information Systems (MIS) и увлеченный веб-разработкой. Начал свой путь в программировании с основ HTML и CSS, и с тех пор постоянно расширяю свои навыки.',
  'Мне нравится создавать красивые и функциональные веб-приложения, которые решают реальные проблемы. Постоянно изучаю новые технологии и лучшие практики разработки.',
  'В свободное время участвую в различных мероприятиях, организовываю культурные события и делюсь своими знаниями с сообществом.',
];

const About = () => {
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
      { threshold: 0.15 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about-section" ref={sectionRef}>
      <div className="container">
        {/* Заголовок с бейджем */}
        <div className="about-header">
          <div
            className="about-badge reveal-on-scroll fade-up"
            style={{ transitionDelay: "0s" }}
          >
            <Sparkles size={14} className="badge-sparkle" />
            <span>Познакомимся поближе</span>
          </div>
          <h2
            className="about-title reveal-on-scroll title-reveal"
            style={{ transitionDelay: "0.1s" }}
          >
            Обо мне
          </h2>
        </div>

        {/* Двухколоночный контент */}
        <div className="about-grid">
          {/* Левая колонка: 3 карточки текста */}
          <div className="about-text-column">
            {aboutParagraphs.map((text, index) => (
              <div
                key={index}
                className="about-card reveal-on-scroll slide-left"
                style={{ transitionDelay: `${index * 0.12}s` }}
              >
                <p>{text}</p>
              </div>
            ))}
          </div>

          {/* Правая колонка: Сетка навыков */}
          <div className="skills-column">
            <h3 className="skills-heading reveal-on-scroll fade-up">Навыки</h3>
            <div className="skills-grid">
              {skillsData.map((skill, index) => {
                const IconComponent = skill.icon;
                return (
                  <div
                    className="skill-card reveal-on-scroll scale-up"
                    key={index}
                    style={{
                      transitionDelay: `${index * 0.08}s`,
                      "--skill-color": skill.color,
                    }}
                  >
                    <div className="skill-card-top">
                      <div
                        className="skill-icon-wrapper"
                        style={{ backgroundColor: skill.iconBg }}
                      >
                        <IconComponent size={20} color="#ffffff" />
                      </div>
                      <span
                        className="skill-percent"
                        style={{ color: skill.color }}
                      >
                        {skill.progress}
                      </span>
                    </div>

                    <span className="skill-name">{skill.name}</span>

                    <div className="skill-progress-bar">
                      <div
                        className="skill-progress-fill"
                        style={{
                          "--target-width": skill.progress,
                          "--fill-delay": `${0.25 + index * 0.08}s`,
                          backgroundColor: skill.color,
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;