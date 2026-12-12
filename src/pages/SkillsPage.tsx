import {
  type CSSProperties,
  type MouseEvent,
  useEffect,
  useRef,
  useState,
} from 'react';
import { motion } from 'motion/react';
import {
  Brain,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  Keyboard,
  Layout,
  MousePointerClick,
  Wrench,
} from 'lucide-react';
import { TechLogoIcon } from '../components/TechLogoIcon';

interface ToolkitCard {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  tagline: string;
  icon: 'brain' | 'code' | 'layout' | 'database' | 'cloud' | 'wrench' | 'keyboard';
  skills: string[];
}

const TOOLKIT_CARDS: ToolkitCard[] = [
  {
    id: 'ai-ml',
    index: '01',
    title: 'AI & Machine Learning',
    shortLabel: 'AI & ML',
    tagline: 'Deep learning architectures, computer vision & predictive intelligence',
    icon: 'brain',
    skills: [
      'Python',
      'TensorFlow',
      'CNN',
      'OpenCV',
      'Machine Learning',
      'Deep Learning',
    ],
  },
  {
    id: 'programming-languages',
    index: '02',
    title: 'Programming Languages',
    shortLabel: 'Languages',
    tagline: 'Strongly typed systems, scripting & algorithmic foundations',
    icon: 'code',
    skills: ['Java', 'Python', 'C', 'C++', 'JavaScript'],
  },
  {
    id: 'frontend-development',
    index: '03',
    title: 'Frontend Development',
    shortLabel: 'Frontend',
    tagline: 'Responsive interfaces, modern component architecture & motion',
    icon: 'layout',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Bootstrap'],
  },
  {
    id: 'backend-database',
    index: '04',
    title: 'Backend & Database',
    shortLabel: 'Backend & DB',
    tagline: 'RESTful server architecture, relational schemas & persistent storage',
    icon: 'database',
    skills: ['Spring Boot', 'MongoDB', 'MySQL', 'Node.js', 'Supabase'],
  },
  {
    id: 'cloud-data',
    index: '05',
    title: 'Cloud & Data',
    shortLabel: 'Cloud & Data',
    tagline: 'Cloud data warehousing, managed databases & live application hosting',
    icon: 'cloud',
    skills: [
      'AWS',
      'Snowflake',
      'Cloud Data Warehousing',
      'MongoDB Atlas',
      'Supabase Cloud',
      'Streamlit Cloud',
    ],
  },
  {
    id: 'tools-technologies',
    index: '06',
    title: 'Tools & Technologies',
    shortLabel: 'Tools',
    tagline: 'Version control, collaborative workflows & cloud notebook environments',
    icon: 'wrench',
    skills: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA', 'Google Colab'],
  },
  {
    id: 'typewriting-english',
    index: '07',
    title: 'Typewriting – English',
    shortLabel: 'Typewriting',
    tagline: 'Certified high-speed touch typing, accuracy & clean documentation',
    icon: 'keyboard',
    skills: [
      'English Typewriting',
      'Touch Typing Proficiency',
      'Technical Documentation',
      'High-Accuracy Speed Typing',
    ],
  },
];

const AMBIENT_PARTICLES = [
  { left: '8%', top: '18%', size: 4, dur: '6.8s', delay: '0s' },
  { left: '16%', top: '68%', size: 3, dur: '8.2s', delay: '1.1s' },
  { left: '24%', top: '34%', size: 3.5, dur: '7.4s', delay: '0.5s' },
  { left: '36%', top: '82%', size: 4, dur: '9.1s', delay: '1.8s' },
  { left: '48%', top: '14%', size: 3, dur: '6.5s', delay: '2.2s' },
  { left: '62%', top: '26%', size: 4, dur: '7.9s', delay: '0.7s' },
  { left: '74%', top: '76%', size: 3.5, dur: '8.6s', delay: '1.4s' },
  { left: '84%', top: '22%', size: 4.5, dur: '7.2s', delay: '2.5s' },
  { left: '90%', top: '58%', size: 3, dur: '9.4s', delay: '0.3s' },
  { left: '12%', top: '86%', size: 3.5, dur: '7.8s', delay: '1.9s' },
  { left: '54%', top: '88%', size: 3, dur: '8.0s', delay: '0.9s' },
  { left: '78%', top: '42%', size: 3.5, dur: '6.9s', delay: '2.1s' },
];

function renderHeaderIcon(icon: ToolkitCard['icon']) {
  const cls = 'w-5 h-5 text-[#0A0A0A]';
  switch (icon) {
    case 'brain':
      return <Brain className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'layout':
      return <Layout className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={cls} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={cls} aria-hidden="true" />;
    case 'keyboard':
      return <Keyboard className={cls} aria-hidden="true" />;
  }
}

export function SkillsPage() {
  const sectionRef = useRef<HTMLElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [entranceDone, setEntranceDone] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 30, opacity: 0 });

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)');
    const update = () => setIsCompact(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  // Native IntersectionObserver for smooth staggered scroll reveal
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      setEntranceDone(true);
      return;
    }

    let timer: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setIsVisible(true);
          timer = window.setTimeout(() => setEntranceDone(true), 950);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleStageMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      isCompact
    ) {
      return;
    }
    const deck = deckRef.current;
    if (!deck) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;

    const tiltY = normX * 11;
    const tiltX = -normY * 9;
    const glareX = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const glareY = Math.round(((e.clientY - rect.top) / rect.height) * 100);

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = window.requestAnimationFrame(() => {
      deck.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
      deck.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
      setGlarePos({ x: glareX, y: glareY, opacity: 1 });
    });
  };

  const handleStageMouseLeave = () => {
    const deck = deckRef.current;
    if (deck) {
      deck.style.setProperty('--tilt-x', '0deg');
      deck.style.setProperty('--tilt-y', '0deg');
    }
    setHoveredIndex(null);
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  const cycleCard = (direction: -1 | 1) => {
    setActiveIndex(
      (prev) => (prev + direction + TOOLKIT_CARDS.length) % TOOLKIT_CARDS.length
    );
  };

  const total = TOOLKIT_CARDS.length;

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="scroll-mt-16 relative overflow-hidden portfolio-gray-canvas border-b border-zinc-300/70 py-16 sm:py-24 text-[#0A0A0A]"
    >
      {/* Subtle Monochrome Gray Ambient Glow & Floating Particles */}
      <div
        className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-[560px] sm:w-[820px] h-[360px] sm:h-[460px] rounded-full blur-[110px] bg-zinc-400/25"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {AMBIENT_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="skills-particle absolute rounded-full bg-zinc-500/35"
            style={
              {
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                '--p-dur': p.dur,
                '--p-delay': p.delay,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Header matching Portfolio Theme */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto space-y-3 pb-10 sm:pb-14"
        >
          <p className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-zinc-600">
            03 — MY TOOLKIT
          </p>
          <h2 className="text-[clamp(2.25rem,5vw,3.75rem)] font-semibold tracking-tight leading-[1.06] text-[#0A0A0A]">
            Things I Build With.
          </h2>
          <p className="text-base sm:text-lg text-zinc-700 leading-relaxed max-w-xl mx-auto">
            Technologies, tools and skills I use to turn ideas into reality.
          </p>
        </motion.header>

        {/* Interactive 3D Stacked Frosted-Light Monochrome Glassmorphism Stage */}
        <div
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          className="skills-3d-perspective relative mx-auto flex flex-col items-center justify-center pt-10 sm:pt-12 pb-4"
        >
          <div
            ref={deckRef}
            className="skills-3d-deck relative w-full max-w-[360px] sm:max-w-[540px] md:max-w-[600px] h-[450px] sm:h-[445px] md:-translate-x-16 lg:-translate-x-24"
          >
            <div className="skills-float-layer relative w-full h-full">
              {TOOLKIT_CARDS.map((card, idx) => {
                const depth = (idx - activeIndex + total) % total;
                const isFront = depth === 0;
                const isHovered = hoveredIndex === idx;

                const baseX = isCompact ? 0 : depth * 42;
                const baseY = isCompact ? -depth * 16 : -depth * 13;
                const baseZ = isCompact ? -depth * 52 : -depth * 68;
                const baseScale = Math.max(
                  0.74,
                  1 - depth * (isCompact ? 0.044 : 0.04)
                );
                const baseRotateY = isCompact
                  ? 0
                  : depth === 0
                    ? 0
                    : -4 - depth * 1.25;

                const hoverZ = isHovered ? (isFront ? 26 : 24) : 0;
                const hoverY = isHovered && !isFront ? -12 : 0;

                const tx = baseX;
                const ty = isVisible ? baseY + hoverY : baseY + 64 + depth * 10;
                const tz = isVisible ? baseZ + hoverZ : baseZ - 140;
                const sc = isVisible ? baseScale : baseScale * 0.94;
                const opacity = isVisible
                  ? Math.max(0.38, 1 - depth * (isCompact ? 0.11 : 0.1))
                  : 0;

                const zIndex = total - depth + (isHovered && !isFront ? 2 : 0);
                const delayMs = !entranceDone && isVisible ? depth * 75 : 0;

                return (
                  <article
                    key={card.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${card.title} skill card${
                      isFront
                        ? ' (currently active)'
                        : ' — click to bring to front'
                    }`}
                    aria-pressed={isFront}
                    data-front={isFront ? 'true' : 'false'}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveIndex(idx);
                      } else if (e.key === 'ArrowRight') {
                        e.preventDefault();
                        cycleCard(1);
                      } else if (e.key === 'ArrowLeft') {
                        e.preventDefault();
                        cycleCard(-1);
                      }
                    }}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() =>
                      setHoveredIndex((curr) => (curr === idx ? null : curr))
                    }
                    className="skills-glass-card rounded-[26px] p-6 sm:p-8 flex flex-col justify-between cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
                    style={
                      {
                        zIndex,
                        opacity,
                        transform: `translate3d(${tx}px, ${ty}px, ${tz}px) rotateY(${baseRotateY}deg) scale(${sc})`,
                        transitionDelay: `${delayMs}ms`,
                      } as CSSProperties
                    }
                  >
                    {/* Subtle cursor-tracking specular white glass sheen on front card */}
                    {isFront && (
                      <div
                        className="pointer-events-none absolute inset-0 rounded-[26px] transition-opacity duration-300"
                        style={{
                          opacity: glarePos.opacity * 0.7,
                          background: `radial-gradient(circle 280px at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.75), transparent 70%)`,
                        }}
                        aria-hidden="true"
                      />
                    )}

                    {/* Top Card Bar */}
                    <div className="relative z-10 flex items-start justify-between gap-4 pb-4 border-b border-zinc-300/80">
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs sm:text-[13px] font-semibold text-zinc-600 tabular-nums">
                            {card.index} / 0{total}
                          </span>
                          <span
                            className="w-1 h-1 rounded-full bg-zinc-400"
                            aria-hidden="true"
                          />
                          <span className="font-mono text-xs sm:text-[13px] font-semibold text-[#0A0A0A]">
                            {card.skills.length} Skills
                          </span>
                        </div>
                        <h3 className="text-2xl sm:text-[1.7rem] font-semibold tracking-tight text-[#0A0A0A] leading-snug">
                          {card.title}
                        </h3>
                        <p className="text-sm sm:text-[15px] text-zinc-700 leading-relaxed">
                          {card.tagline}
                        </p>
                      </div>

                      <div className="w-12 h-12 rounded-2xl bg-[#ECEEF2] border border-zinc-300/90 flex items-center justify-center shrink-0">
                        {renderHeaderIcon(card.icon)}
                      </div>
                    </div>

                    {/* Skill Items with High-Contrast Large Typography & Monochrome Icons */}
                    <div className="relative z-10 py-5 flex-1 flex items-center">
                      <ul className="w-full grid grid-cols-2 gap-3">
                        {card.skills.map((skill) => (
                          <li
                            key={skill}
                            className="flex items-center gap-3 px-3.5 py-3 rounded-xl bg-white border border-zinc-300/90 shadow-2xs hover:border-[#0A0A0A] transition-colors"
                          >
                            <span className="w-8 h-8 rounded-lg bg-[#F4F5F8] border border-zinc-200/90 flex items-center justify-center shrink-0">
                              <TechLogoIcon name={skill} className="w-[18px] h-[18px]" />
                            </span>
                            <span className="text-sm sm:text-[15px] font-semibold text-[#0A0A0A] leading-tight">
                              {skill}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Card Footer Strip */}
                    <div className="relative z-10 pt-3.5 border-t border-zinc-300/80 flex items-center justify-between text-xs sm:text-[13px] font-mono text-zinc-700">
                      <span className="font-medium">
                        {isFront ? 'ACTIVE LAYER' : 'CLICK TO BRING FORWARD'}
                      </span>
                      <span className="text-[#0A0A0A] font-semibold">
                        {card.shortLabel}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* High-Contrast Deck Controls & Category Selector Below the 3D Stack */}
        <div className="relative z-30 mt-14 sm:mt-16 flex flex-col items-center gap-6 w-full max-w-4xl mx-auto">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => cycleCard(-1)}
              aria-label="Previous skill card"
              className="w-11 h-11 rounded-full bg-white border border-zinc-400 hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A] flex items-center justify-center text-[#0A0A0A] shadow-sm transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <p className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white border border-zinc-300 font-mono text-xs sm:text-sm font-medium text-[#0A0A0A] shadow-sm">
              <MousePointerClick
                className="w-4 h-4 text-[#0A0A0A]"
                aria-hidden="true"
              />
              <span>Click a card to explore</span>
            </p>

            <button
              type="button"
              onClick={() => cycleCard(1)}
              aria-label="Next skill card"
              className="w-11 h-11 rounded-full bg-white border border-zinc-400 hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A] flex items-center justify-center text-[#0A0A0A] shadow-sm transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Direct Card Selector Pills */}
          <div
            role="tablist"
            aria-label="Select skill category card"
            className="flex flex-wrap items-center justify-center gap-2.5"
          >
            {TOOLKIT_CARDS.map((card, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={card.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`px-4 py-2 rounded-full font-mono text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-[#0A0A0A] text-white border-[#0A0A0A] shadow-md'
                      : 'bg-white text-[#18181B] border-zinc-300 shadow-xs hover:border-[#0A0A0A] hover:bg-zinc-50'
                  }`}
                >
                  <span
                    className={`mr-1.5 tabular-nums ${
                      isSelected ? 'text-zinc-300' : 'text-zinc-500'
                    }`}
                  >
                    {card.index}
                  </span>
                  <span>{card.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
