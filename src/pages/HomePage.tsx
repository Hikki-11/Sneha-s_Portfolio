import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  FileText,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { PortraitFrame } from '../components/PortraitFrame';
import { SocialPlaceholderLink } from '../components/SocialPlaceholderLink';
import { ResumePreviewModal } from '../components/ResumePreviewModal';

const MARQUEE_ITEMS = [
  'Software Development',
  'Java Backend',
  'Responsive Frontend',
  'Artificial Intelligence',
  'Machine Learning',
  'IoT & Embedded Systems',
  'Computer Vision',
  'Predictive Maintenance',
];

function TypewriterName({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState(text);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (!mq.matches) {
      setDisplayed('');
      setIsDeleting(false);
    }
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayed(text);
      return;
    }

    let timeoutId: number;

    if (!isDeleting && displayed.length < text.length) {
      timeoutId = window.setTimeout(() => {
        setDisplayed(text.slice(0, displayed.length + 1));
      }, 135);
    } else if (!isDeleting && displayed.length === text.length) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(true);
      }, 1500);
    } else if (isDeleting && displayed.length > 0) {
      timeoutId = window.setTimeout(() => {
        setDisplayed(text.slice(0, displayed.length - 1));
      }, 85);
    } else if (isDeleting && displayed.length === 0) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false);
      }, 360);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayed, isDeleting, text, reducedMotion]);

  return (
    <span className="inline-flex items-baseline min-h-[1.05em]" aria-label={text}>
      <span aria-hidden="true">{displayed}</span>
      {!reducedMotion && (
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, times: [0, 0.49, 0.5, 1] }}
          className="inline-block w-[3px] sm:w-[4px] h-[0.82em] bg-[#0A0A0A] ml-1.5 translate-y-[0.04em]"
        />
      )}
    </span>
  );
}

interface HomePageProps {
  onScrollToSection?: (sectionId: string) => void;
}

const GLOW_ICON_CLASS =
  'w-12 h-12 rounded-full bg-white/90 border border-zinc-300/90 text-zinc-800 shadow-[0_0_20px_rgba(113,113,122,0.32)] hover:shadow-[0_0_30px_rgba(63,63,70,0.52)] hover:border-zinc-500 hover:bg-zinc-100 hover:text-[#0A0A0A] hover:-translate-y-0.5 transition-all duration-300';

export function HomePage({ onScrollToSection }: HomePageProps) {
  const [resumeOpen, setResumeOpen] = useState(false);

  const scrollTo = (id: string) => {
    if (onScrollToSection) {
      onScrollToSection(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="scroll-mt-16 portfolio-gray-canvas min-h-[calc(100vh-4rem)] flex flex-col justify-between"
    >
      {/* Editorial Split Hero fitting viewport harmoniously */}
      <div className="flex-1 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-10 lg:py-12 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-10">
            <div className="space-y-6">
              {/* Soft gray pill matching the provided visual reference */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#E5E7EB]/85 border border-zinc-300/90 text-xs sm:text-[13px] font-mono text-zinc-700 tracking-tight shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                  <span
                    className="w-2 h-2 rounded-full bg-zinc-500 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Available for Software Engineering Roles</span>
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="text-[clamp(3.25rem,6.8vw,5.75rem)] font-semibold tracking-[-0.02em] leading-[1.02] text-[#0A0A0A]"
              >
                <TypewriterName text={PROFILE.displayNameUpper} />
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif italic text-2xl sm:text-[1.75rem] lg:text-[2rem] text-zinc-700 leading-snug"
              >
                {PROFILE.professionalTitle}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-lg text-zinc-600 leading-[1.75] max-w-[60ch] pt-1"
              >
                {PROFILE.homeIntroduction}
              </motion.p>
            </div>

            {/* Primary Actions & Glowing Logo-Only Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8 pt-2"
            >
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-[18px] bg-[#1C1D21] text-white text-sm sm:text-[15px] font-medium hover:bg-[#0A0A0A] hover:-translate-y-0.5 active:scale-[0.98] shadow-[0_6px_18px_-6px_rgba(24,24,27,0.32)] hover:shadow-[0_12px_26px_-8px_rgba(24,24,27,0.42)] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo('projects')}
                  className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-[18px] border border-zinc-200/90 bg-[#F7F8FA] text-[#0A0A0A] text-sm sm:text-[15px] font-medium hover:border-zinc-400 hover:bg-white hover:-translate-y-0.5 active:scale-[0.98] shadow-[0_4px_14px_-6px_rgba(24,24,27,0.1)] hover:shadow-[0_10px_22px_-8px_rgba(24,24,27,0.16)] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>View Projects</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>

              {/* Icon-Only Social Logos with Gray Glow Effect + Scroll Cue */}
              <div className="pt-6 border-t border-zinc-300/70 flex flex-wrap items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <SocialPlaceholderLink
                    label="GitHub"
                    url={PROFILE.githubUrl}
                    placeholderNote="Set PROFILE.githubUrl in src/data/portfolioData.ts to link your GitHub profile."
                    icon={<Github className="w-5 h-5" aria-hidden="true" />}
                    iconOnly
                    className={GLOW_ICON_CLASS}
                  />
                  <SocialPlaceholderLink
                    label="LinkedIn"
                    url={PROFILE.linkedinUrl}
                    placeholderNote="Set PROFILE.linkedinUrl in src/data/portfolioData.ts to link your LinkedIn profile."
                    icon={<Linkedin className="w-5 h-5" aria-hidden="true" />}
                    iconOnly
                    className={GLOW_ICON_CLASS}
                  />
                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label="Send Email to Sneha R"
                    title={PROFILE.email}
                    className={`inline-flex items-center justify-center ${GLOW_ICON_CLASS}`}
                  >
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => scrollTo('about')}
                  className="inline-flex items-center gap-2 text-xs font-mono text-zinc-500 hover:text-[#0A0A0A] transition-colors cursor-pointer"
                >
                  <span>Scroll to explore</span>
                  <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right Portrait Column with smooth blur-to-sharp fade-up reveal */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <PortraitFrame
              variant="editorial"
              src={PROFILE.portraitUrl}
              className="w-full min-h-[340px] sm:min-h-[420px] lg:min-h-[450px] lg:max-h-[540px] lg:h-full shadow-[0_12px_36px_rgba(24,24,27,0.12)]"
              allowUpload={false}
            />
          </motion.div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider flowing directly into About */}
      <div className="border-y border-zinc-300/70 bg-white/70 backdrop-blur-sm py-4 overflow-hidden select-none">
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center text-sm text-zinc-600 tracking-wide whitespace-nowrap"
            >
              <span className="px-6">{item}</span>
              <span className="text-zinc-400" aria-hidden="true">·</span>
            </div>
          ))}
        </div>
      </div>
      {/* Frosted Glass Resume Preview Modal */}
      <ResumePreviewModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </section>
  );
}
