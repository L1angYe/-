import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import BorderGlow from './components/BorderGlow';
import './styles.css';

const INITIAL_VISIBLE_WORKS = 36;

const getPreviewImage = (image) => image.replace('/optimized/works/', '/optimized/works-preview/');

let gsapLoader;
const loadGsap = () => {
  if (!gsapLoader) {
    gsapLoader = Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]).then(([gsapModule, scrollTriggerModule]) => {
      const gsap = gsapModule.gsap || gsapModule.default;
      const ScrollTrigger = scrollTriggerModule.ScrollTrigger || scrollTriggerModule.default;
      gsap.registerPlugin(ScrollTrigger);
      return { gsap, ScrollTrigger };
    });
  }

  return gsapLoader;
};

function Icon({ children, size = 18 }) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width={size}
    >
      {children}
    </svg>
  );
}

function ApertureIcon({ size }) {
  return (
    <Icon size={size}>
      <circle cx="12" cy="12" r="10" />
      <path d="m14.31 8 5.74 9.94" />
      <path d="M9.69 8h11.48" />
      <path d="m7.38 12 5.74-9.94" />
      <path d="M9.69 16 3.95 6.06" />
      <path d="M14.31 16H2.83" />
      <path d="m16.62 12-5.74 9.94" />
    </Icon>
  );
}

function ChevronDownIcon({ size }) {
  return (
    <Icon size={size}>
      <path d="m6 9 6 6 6-6" />
    </Icon>
  );
}

function ChevronUpIcon({ size }) {
  return (
    <Icon size={size}>
      <path d="m18 15-6-6-6 6" />
    </Icon>
  );
}

function MailIcon({ size }) {
  return (
    <Icon size={size}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </Icon>
  );
}

function PhoneIcon({ size }) {
  return (
    <Icon size={size}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.63a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.45-1.2a2 2 0 0 1 2.11-.45c.85.3 1.73.51 2.63.63A2 2 0 0 1 22 16.92z" />
    </Icon>
  );
}

function App() {
  const rootRef = useRef(null);
  const worksRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [activeWork, setActiveWork] = useState(null);
  const [publishedWorks, setPublishedWorks] = useState([]);
  const [worksLoaded, setWorksLoaded] = useState(false);

  const visibleWorks = expanded
    ? publishedWorks
    : publishedWorks.slice(0, INITIAL_VISIBLE_WORKS);

  const stats = [
    { value: '8+', label: '年影像经验' },
    { value: '120+', label: '商业与个人项目' },
  ];

  useEffect(() => {
    let mounted = true;

    import('./data/works').then(({ publishedWorks: loadedWorks }) => {
      if (!mounted) return;
      setPublishedWorks(loadedWorks);
      setWorksLoaded(true);
    });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    let ctx;
    let cancelled = false;

    loadGsap().then(({ gsap }) => {
      if (cancelled) return;

      ctx = gsap.context(() => {
      gsap.set('.opening-curtain', { scaleX: 1, transformOrigin: 'left center' });
      gsap.set('.nav-glow', { autoAlpha: 0, y: -70, scaleX: 0.9 });
      gsap.set('.hero-media', { scale: 1.16 });
      gsap.set('.hero-title-mask', { clipPath: 'inset(0 100% 0 0)' });
      gsap.set('.hero-title', { x: -96, scaleX: 0.72, transformOrigin: 'left center' });
      gsap.set('.hero-actions', { autoAlpha: 0, y: 24 });

      const opening = gsap.timeline({ defaults: { ease: 'power4.out' } });
      opening
        .to('.opening-curtain', {
          scaleX: 0,
          duration: 1.35,
          ease: 'expo.inOut',
        })
        .to(
          '.hero-media',
          {
            scale: 1.04,
            duration: 2.2,
            ease: 'expo.out',
          },
          '-=1.05',
        )
        .to(
          '.nav-glow',
          {
            autoAlpha: 1,
            y: 0,
            scaleX: 1,
            duration: 1.1,
          },
          '-=1.55',
        )
        .to(
          '.hero-title-mask',
          {
            clipPath: 'inset(0 0% 0 0)',
            duration: 1.65,
            ease: 'expo.inOut',
          },
          '-=1.0',
        )
        .to(
          '.hero-title',
          {
            x: 0,
            scaleX: 1,
            duration: 1.7,
            ease: 'expo.out',
          },
          '-=1.35',
        )
        .to(
          '.hero-actions',
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.0,
          },
          '-=0.65',
        );

      gsap.to('.hero-media', {
        yPercent: 9,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      gsap.utils.toArray('.section').forEach((section) => {
        const english = section.querySelector('.section-heading span, .contact-inner span');
        const heading = section.querySelector('.section-heading h2');
        const cards = section.querySelectorAll(
          '.portrait-card, .bio-card, .contact p, .contact-actions',
        );

        if (english) {
          gsap.from(english, {
            xPercent: -36,
            scaleX: 0.72,
            autoAlpha: 0,
            duration: 1.45,
            ease: 'expo.out',
            transformOrigin: 'left center',
            scrollTrigger: {
              trigger: section,
              start: 'top 72%',
            },
          });
        }

        if (heading) {
          gsap.from(heading, {
            clipPath: 'inset(0 100% 0 0)',
            x: -56,
            duration: 1.15,
            delay: 0.1,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 70%',
            },
          });
        }

        if (cards.length) {
          gsap.from(cards, {
            y: 76,
            autoAlpha: 0,
            duration: 1.25,
            ease: 'power4.out',
            stagger: 0.16,
            scrollTrigger: {
              trigger: section,
              start: 'top 62%',
            },
          });
        }
      });

      gsap.utils.toArray('.portrait img').forEach((image) => {
        gsap.fromTo(
          image,
          {
            yPercent: -4,
            scale: 1.06,
          },
          {
            yPercent: 4,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: image,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.4,
            },
          },
        );
      });
      }, root);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    let ctx;
    let cancelled = false;

    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return;

      ctx = gsap.context(() => {
      const cards = expanded ? '.work-card.is-new' : '.work-card';
      gsap.from(cards, {
        y: expanded ? -22 : 52,
        clipPath: 'inset(0 0 100% 0)',
        autoAlpha: 0,
        duration: expanded ? 0.48 : 0.78,
        ease: 'power3.out',
        stagger: {
          each: expanded ? 0.012 : 0.024,
          from: 'start',
        },
        scrollTrigger: expanded
          ? undefined
          : {
              trigger: '.gallery',
              start: 'top 76%',
            },
      });
      ScrollTrigger.refresh();
      }, worksRef);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [visibleWorks.length, expanded]);

  useEffect(() => {
    if (!activeWork) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveWork(null);
      }
    };

    document.body.classList.add('has-lightbox');
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.classList.remove('has-lightbox');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeWork]);

  const handleCollapseWorks = () => {
    setExpanded(false);
    requestAnimationFrame(() => {
      worksRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <main ref={rootRef}>
      <div className="opening-curtain" aria-hidden="true" />
      <BorderGlow
        className="nav-glow"
        edgeSensitivity={18}
        glowColor="192 100 72"
        backgroundColor="rgba(8, 12, 17, 0.5)"
        borderRadius={999}
        glowRadius={28}
        glowIntensity={0.75}
        coneSpread={18}
        colors={['#7de3ff', '#ff8baa', '#c7ff72']}
        fillOpacity={0.22}
        animated
      >
        <nav className="nav" aria-label="主导航">
          <a className="brand" href="#top">
            <ApertureIcon size={21} />
            <span>L1angYe</span>
          </a>
          <div className="nav-links">
            <a href="#about">简介</a>
            <a href="#works">作品</a>
            <a href="#contact">联系</a>
          </div>
        </nav>
      </BorderGlow>

      <section id="top" className="hero section">
        <div className="hero-media" aria-hidden="true" />
        <div className="hero-content-wrap">
          <div className="hero-content">
            <div className="hero-title-mask">
              <h1 className="hero-title">
                我们不只是用相机拍照，我们带到摄影中去的是所有我们读过的书，看过的电影，听过的音乐，爱过的人-安塞尔·亚当斯
                (Ansel Adams)
              </h1>
            </div>
            <div className="hero-actions">
              <a className="primary-action" href="#works">
                查看作品
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about section">
        <div className="section-heading">
          <span>Profile</span>
          <h2>个人简介</h2>
        </div>
        <div className="about-grid">
          <BorderGlow
            className="portrait-card"
            edgeSensitivity={24}
            glowColor="330 95 78"
            backgroundColor="rgba(10, 13, 18, 0.72)"
            borderRadius={16}
            glowRadius={42}
            glowIntensity={0.82}
            coneSpread={24}
            colors={['#ff8baa', '#7de3ff', '#c7ff72']}
            fillOpacity={0.14}
          >
            <div className="portrait">
              <div className="portrait-glow" />
              <img
                src="/optimized/profile-portrait.webp"
                alt="L1angYe 个人简介照片"
              />
            </div>
          </BorderGlow>
          <BorderGlow
            className="bio-card"
            edgeSensitivity={22}
            glowColor="192 100 76"
            backgroundColor="rgba(10, 13, 18, 0.66)"
            borderRadius={16}
            glowRadius={48}
            glowIntensity={0.78}
            coneSpread={26}
            colors={['#7de3ff', '#ff8baa', '#8ee6a8']}
            fillOpacity={0.16}
          >
            <div className="bio">
              <p>
                你好，我是一名摄影师。我的创作长期围绕人与空间、自然光与人造光之间的张力展开，擅长在复杂环境中提炼安静、有秩序的画面。
              </p>
              <p>
                这种提炼并非刻意删减，而是在混乱中认出某种潜在的几何关系——一根窗框分割了墙面，一道阴影定义了距离，一个人的站立让整个空间有了重心。我关注的不是被摄物本身，而是它们之间的相对位置：光从哪里来，落在哪里，人如何走进或离开这片光。
              </p>
              <p>
                在拍摄时，我等待那个所有元素自行对齐的瞬间。不是创造秩序，而是找到秩序——这是我理解的摄影。
              </p>
              <div className="stats">
                {stats.map((item) => (
                  <div key={item.label}>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </BorderGlow>
        </div>
      </section>

      <section id="works" className="works section" ref={worksRef}>
        <div className="section-heading split">
          <div>
            <span>Selected Works</span>
            <h2>摄影作品</h2>
          </div>
        </div>

        <div className="gallery">
          {worksLoaded && visibleWorks.length === 0 ? (
            <div className="empty-gallery">
              还没有上传作品。点击上方“上传作品”，你的照片会自动出现在这里。
            </div>
          ) : null}
          {visibleWorks.map((work, index) => (
            <button
              className={`work-card${expanded && index >= INITIAL_VISIBLE_WORKS ? ' is-new' : ''}`}
              key={work.id}
              type="button"
              style={{ '--work-ratio': work.width / work.height }}
              onClick={() => setActiveWork(work)}
              aria-label="放大查看作品"
            >
              <img
                src={getPreviewImage(work.image)}
                alt={work.title}
                width={work.width}
                height={work.height}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 520px) 42vw, (max-width: 820px) 30vw, 260px"
              />
            </button>
          ))}
        </div>

        {publishedWorks.length > INITIAL_VISIBLE_WORKS && !expanded ? (
          <button
            className="expand-button"
            type="button"
            onClick={() => setExpanded((current) => !current)}
          >
            <ChevronDownIcon size={18} />
            {`展开全部 ${publishedWorks.length} 件作品`}
          </button>
        ) : null}

        {expanded ? (
          <button
            className="floating-collapse"
            type="button"
            onClick={handleCollapseWorks}
            aria-label="收起作品"
          >
            <ChevronUpIcon size={18} />
            收起作品
          </button>
        ) : null}
      </section>

      {activeWork ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="作品大图预览"
          onClick={() => setActiveWork(null)}
        >
          <img
            src={activeWork.image}
            alt={activeWork.title}
            width={activeWork.width}
            height={activeWork.height}
            decoding="async"
          />
        </div>
      ) : null}

      <section id="contact" className="contact section">
        <div className="contact-inner">
          <span>Contact</span>
          <p>商业拍摄、肖像创作、展览合作或项目咨询，欢迎通过以下方式联系。</p>
          <div className="contact-actions">
            <a href="mailto:2731030674@qq.com">
              <MailIcon size={18} />
              2731030674@qq.com
            </a>
            <a href="tel:+8613228450072">
              <PhoneIcon size={18} />
              13228450072
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
