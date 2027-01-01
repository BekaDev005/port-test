import { useEffect, useState, useRef } from "react";
import API from "../services/api";
import { Sparkles, ExternalLink, Globe, FileText, Sun, ShoppingCart } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const defaultProjects = [
  {
    _id: "1",
    title: "Portfolio Website",
    description: "Современный сайт-портфолио с адаптивным дизайном и плавными анимациями",
    techStack: ["React", "Tailwind CSS", "TypeScript"],
    githubUrl: "https://github.com",
    demoUrl: "https://example.com",
  },
  {
    _id: "2",
    title: "Task Manager",
    description: "Приложение для управления задачами с возможностью создания проектов и командной работы",
    techStack: ["React", "Node.js", "MongoDB"],
    githubUrl: "https://github.com",
    demoUrl: "https://example.com",
  },
  {
    _id: "3",
    title: "Weather App",
    description: "Погодное приложение с прогнозом на неделю и красивой визуализацией данных",
    techStack: ["JavaScript", "API", "CSS"],
    githubUrl: "https://github.com",
    demoUrl: "https://example.com",
  },
  {
    _id: "4",
    title: "E-commerce Platform",
    description: "Платформа электронной коммерции с корзиной, оплатой и личным кабинетом",
    techStack: ["React", "Redux", "Stripe"],
    githubUrl: "https://github.com",
    demoUrl: "https://example.com",
  },
];

const cardThemes = [
  {
    bg: "linear-gradient(135deg, #a855f7 0%, #ec4899 50%, #3b82f6 100%)",
    icon: Globe,
    demoBg: "linear-gradient(135deg, #a855f7 0%, #ec4899 100%)",
  },
  {
    bg: "linear-gradient(135deg, #10b981 0%, #14b8a6 50%, #06b6d4 100%)",
    icon: FileText,
    demoBg: "linear-gradient(135deg, #10b981 0%, #06b6d4 100%)",
  },
  {
    bg: "linear-gradient(135deg, #f97316 0%, #ef4444 50%, #f43f5e 100%)",
    icon: Sun,
    demoBg: "linear-gradient(135deg, #f97316 0%, #ef4444 100%)",
  },
  {
    bg: "linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)",
    icon: ShoppingCart,
    demoBg: "linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)",
  },
];

const getTechTagClass = (techName) => {
  const name = techName.toLowerCase();
  if (name.includes("react")) return "tag-react";
  if (name.includes("tailwind") || name.includes("css")) return "tag-blue";
  if (name.includes("typescript") || name.includes("redux") || name.includes("stripe")) return "tag-purple";
  if (name.includes("node") || name.includes("mongo") || name.includes("sql")) return "tag-green";
  if (name.includes("javascript") || name.includes("js") || name.includes("api")) return "tag-orange";
  return "tag-default";
};

const Projects = () => {
  const sectionRef = useRef(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/projects")
      .then((response) => {
        if (response.data && response.data.length > 0) {
          setProjects(response.data);
        } else {
          setProjects(defaultProjects);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error("Ошибка при загрузке проектов:", error);
        setProjects(defaultProjects);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = sectionRef.current?.querySelectorAll(".reveal-on-scroll");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [loading, projects]);

  return (
    <section id="projects" className="projects-section" ref={sectionRef}>
      <div className="container">
        <div className="projects-header">
          <div
            className="projects-badge reveal-on-scroll fade-up"
            style={{ transitionDelay: "0s" }}
          >
            <Sparkles size={14} className="badge-sparkle" />
            <span>Мои работы</span>
          </div>
          <h2
            className="projects-title reveal-on-scroll title-reveal"
            style={{ transitionDelay: "0.1s" }}
          >
            Проекты
          </h2>
          <p
            className="projects-subtitle reveal-on-scroll fade-up"
            style={{ transitionDelay: "0.2s" }}
          >
            Некоторые из моих последних работ и проектов, над которыми я работал
          </p>
        </div>

        {loading ? (
          <p className="projects-status-text">Загрузка проектов...</p>
        ) : (
          <div className="projects-grid">
            {projects.map((project, index) => {
              const theme = cardThemes[index % cardThemes.length];
              const BannerIcon = theme.icon;

              return (
                <div
                  key={project._id || index}
                  className="project-card reveal-on-scroll scale-up"
                  style={{ transitionDelay: `${index * 0.12}s` }}
                >
                  <div className="project-banner" style={{ background: theme.bg }}>
                    <div className="banner-icon-box">
                      <BannerIcon size={40} color="#ffffff" />
                    </div>
                  </div>

                  <div className="project-body">
                    <h3 className="project-card-title">{project.title}</h3>
                    <p className="project-card-desc">{project.description}</p>

                    <div className="project-tags">
                      {project.techStack?.map((tech, i) => (
                        <span key={i} className={`tech-tag ${getTechTagClass(tech)}`}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-actions">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-github"
                        >
                          <FaGithub size={16} />
                          <span>GitHub</span>
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-demo"
                          style={{ background: theme.demoBg }}
                        >
                          <ExternalLink size={15} />
                          <span>Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;