import { useEffect, useState, useRef } from 'react';
import API from '../services/api';
import { Sparkles, Calendar, Clock, ArrowRight } from 'lucide-react';

const defaultPosts = [
  {
    _id: '1',
    category: 'Карьера',
    title: 'Как я начал свой путь в веб-разработке',
    content: 'История о том, как я сделал первые шаги в программировании и что я узнал за это время...',
    date: '15 Апреля 2026',
    readTime: '5 мин',
    badgeBg: '#8b5cf6',
    cardGlow: 'radial-gradient(circle at top right, rgba(139, 92, 246, 0.08) 0%, #ffffff 60%)',
    btnColor: '#8b5cf6',
  },
  {
    _id: '2',
    category: 'Разработка',
    title: '10 лучших практик React разработки',
    content: 'Делюсь опытом и советами по написанию чистого и эффективного React кода...',
    date: '10 Апреля 2026',
    readTime: '8 мин',
    badgeBg: '#10b981',
    cardGlow: 'radial-gradient(circle at top right, rgba(16, 185, 129, 0.08) 0%, #ffffff 60%)',
    btnColor: '#10b981',
  },
  {
    _id: '3',
    category: 'События',
    title: 'Организация KültürFest: За кулисами',
    content: 'Как мы организовали крупнейший культурный фестиваль и какие уроки я вынес...',
    date: '5 Апреля 2026',
    readTime: '6 мин',
    badgeBg: '#f43f5e',
    cardGlow: 'radial-gradient(circle at top right, rgba(244, 63, 94, 0.08) 0%, #ffffff 60%)',
    btnColor: '#f43f5e',
  },
];

const Blog = () => {
  const sectionRef = useRef(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/posts')
      .then((response) => {
        if (response.data && response.data.length > 0) {
          setPosts(response.data);
        } else {
          setPosts(defaultPosts);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error('Ошибка загрузки постов:', error);
        setPosts(defaultPosts);
        setLoading(false);
      });
  }, []);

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
  }, [loading, posts]);

  return (
    <section id="blog" className="blog-section" ref={sectionRef}>
      <div className="container">
        <div className="blog-header">
          <div
            className="blog-badge reveal-on-scroll fade-up"
            style={{ transitionDelay: '0s' }}
          >
            <Sparkles size={14} className="badge-sparkle" />
            <span>Читайте мой блог</span>
          </div>
          <h2
            className="blog-title reveal-on-scroll title-reveal"
            style={{ transitionDelay: '0.1s' }}
          >
            Блог
          </h2>
          <p
            className="blog-subtitle reveal-on-scroll fade-up"
            style={{ transitionDelay: '0.2s' }}
          >
            Делюсь своими мыслями, опытом и знаниями
          </p>
        </div>

        {loading ? (
          <p style={{ textAlign: 'center', color: '#64748b' }}>Загрузка постов...</p>
        ) : (
          <div className="blog-grid">
            {posts.map((post, index) => {
              const fallback = defaultPosts[index % defaultPosts.length];
              const category = post.category || fallback.category;
              const badgeBg = post.badgeBg || fallback.badgeBg;
              const cardGlow = post.cardGlow || fallback.cardGlow;
              const btnColor = post.btnColor || fallback.btnColor;
              const date = post.date || fallback.date;
              const readTime = post.readTime || fallback.readTime;

              return (
                <article
                  key={post._id || index}
                  className="blog-card reveal-on-scroll fade-up"
                  style={{
                    background: cardGlow,
                    transitionDelay: `${index * 0.12}s`,
                  }}
                >
                  <div>
                    <div className="blog-card-badge-wrapper">
                      <span
                        className="blog-category-badge"
                        style={{ backgroundColor: badgeBg }}
                      >
                        {category}
                      </span>
                    </div>

                    <h3 className="blog-card-title">{post.title}</h3>
                    <p className="blog-card-content">{post.content}</p>
                  </div>

                  <div className="blog-card-footer">
                    <div className="blog-card-meta">
                      <span className="meta-item">
                        <Calendar size={14} /> {date}
                      </span>
                      <span className="meta-item">
                        <Clock size={14} /> {readTime}
                      </span>
                    </div>

                    <a
                      href={`#post-${post._id}`}
                      className="blog-read-more"
                      style={{ color: btnColor }}
                    >
                      <span>Читать далее</span>
                      <ArrowRight size={16} className="read-more-arrow" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Blog;