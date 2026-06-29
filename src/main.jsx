import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Aperture,
  ChevronDown,
  ChevronUp,
  Mail,
  Phone,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BorderGlow from './components/BorderGlow';
import { publishedWorks } from './data/works';
import './styles.css';

const INITIAL_VISIBLE_WORKS = 36;
gsap.registerPlugin(ScrollTrigger);

function App() {
  const rootRef = useRef(null);
  const worksRef = useRef(null);
  const [expanded, setExpanded] = useState(false);

  const visibleWorks = expanded
    ? publishedWorks
    : publishedWorks.slice(0, INITIAL_VISIBLE_WORKS);

  const stats = [
    { value: '8+', label: '年影像经验' },
    { value: '120+', label: '商业与个人项目' },
  ];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.set('.opening-curtain', { scaleX: 1, transformOrigin: 'left center' });
      gsap.set('.nav-glow', { autoAlpha: 0, y: -70, scaleX: 0.9 });
      gsap.set('.hero-media', { scale: 1.16 });
      gsap.set('.hero-title-mask', { clipPath: 'inset(0 100% 0 0)' });
      gsap.set('.hero-title', { x: -96, scaleX: 0.72, transformOrigin: 'left center' });
      gsap.set('.hero-actions', { autoAlpha: 0, y: 24 });
      gsap.set('.scroll-cue', { autoAlpha: 0, y: 16 });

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
        )
        .to(
          '.scroll-cue',
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
          },
          '-=0.55',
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
          '.portrait-card, .bio-card, .work-manager, .contact p, .contact-actions',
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

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.work-card', {
        y: 64,
        clipPath: 'inset(18% 0 18% 0)',
        autoAlpha: 0,
        duration: 1.15,
        ease: 'power4.out',
        stagger: {
          each: 0.035,
          from: 'start',
        },
        scrollTrigger: {
          trigger: '.gallery',
          start: 'top 76%',
        },
      });
      ScrollTrigger.refresh();
    }, worksRef);

    return () => ctx.revert();
  }, [visibleWorks.length]);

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
            <Aperture size={21} />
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
        <div className="scroll-cue">Scroll</div>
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

        <div className="work-manager">
          <div>
            <strong>{publishedWorks.length} 件摄影作品</strong>
            <span>作品已生成轻量 WebP 展示版，部署上线后所有访客都可以看到。</span>
          </div>
        </div>

        <div className="gallery">
          {visibleWorks.length === 0 ? (
            <div className="empty-gallery">
              还没有上传作品。点击上方“上传作品”，你的照片会自动出现在这里。
            </div>
          ) : null}
          {visibleWorks.map((work) => (
            <article className="work-card" key={work.id}>
              <img
                src={work.image}
                alt={work.title}
                width={work.width}
                height={work.height}
                loading="lazy"
                decoding="async"
              />
            </article>
          ))}
        </div>

        {publishedWorks.length > INITIAL_VISIBLE_WORKS && !expanded ? (
          <button
            className="expand-button"
            type="button"
            onClick={() => setExpanded((current) => !current)}
          >
            <ChevronDown size={18} />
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
            <ChevronUp size={18} />
            收起作品
          </button>
        ) : null}
      </section>

      <section id="contact" className="contact section">
        <div className="contact-inner">
          <span>Contact</span>
          <p>商业拍摄、肖像创作、展览合作或项目咨询，欢迎通过以下方式联系。</p>
          <div className="contact-actions">
            <a href="mailto:2731030674@qq.com">
              <Mail size={18} />
              2731030674@qq.com
            </a>
            <a href="tel:+8613228450072">
              <Phone size={18} />
              13228450072
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
