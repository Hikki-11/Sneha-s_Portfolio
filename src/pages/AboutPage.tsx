import { motion } from 'motion/react';
import {
  Brain,
  Code2,
  Cpu,
  GraduationCap,
  Heart,
  Layers,
  Layout,
  Server,
  Sparkles,
  Target,
} from 'lucide-react';
import { ABOUT_CONTENT, PROFILE } from '../data/portfolioData';

const FOCUS_ITEMS = [
  { label: 'Full Stack Development', Icon: Layers },
  { label: 'Java Programming', Icon: Code2 },
  { label: 'Frontend Development', Icon: Layout },
  { label: 'Backend Development & REST APIs', Icon: Server },
  { label: 'Artificial Intelligence & Machine Learning', Icon: Brain },
  { label: 'Internet of Things (IoT)', Icon: Cpu },
] as const;

const PERSPECTIVE_CARDS = [
  {
    number: '01',
    title: 'Professional Interests',
    description:
      'Focused on Full Stack Development, Java programming, backend engineering, responsive web applications, Artificial Intelligence, Machine Learning, and intelligent IoT systems.',
  },
  {
    number: '02',
    title: 'Technical Journey',
    description:
      'Progressed from programming fundamentals in C, C++, Python, and Java to developing web applications, exploring ESP32-based sensor monitoring systems, and building computer vision applications using deep learning.',
  },
  {
    number: '03',
    title: 'Learning Approach',
    description:
      'I believe in learning through hands-on experience. From developing personal projects and practising problem-solving to participating in hackathons and exploring emerging technologies, I continuously challenge myself to grow as a developer.',
  },
  {
    number: '04',
    title: 'Career Interests',
    description:
      'Aspiring to grow as a Full Stack Developer and AI/ML Engineer, with an interest in building scalable applications and intelligent solutions that combine modern software technologies with real-world innovation.',
  },
] as const;

export function AboutPage() {
  return (
    <section
      id="about"
      className="scroll-mt-16 portfolio-gray-canvas border-b border-zinc-300/70 py-14 sm:py-20"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 space-y-16 sm:space-y-20">
        {/* 1. Centered About Me Header */}
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto space-y-4"
        >
          <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold tracking-tight leading-[1.08] text-[#0A0A0A]">
            About Me
          </h2>
          <p className="text-base sm:text-lg font-normal text-zinc-700 leading-relaxed">
            A brief summary of my background, technical interests and career aspirations.
          </p>
        </motion.header>

        {/* 2, 3, 4. Background & Career Focus Card + What I Focus On + What Drives Me */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white border border-zinc-300/80 rounded-2xl shadow-[0_0_36px_rgba(113,113,122,0.24)] hover:shadow-[0_0_48px_rgba(82,82,91,0.34)] transition-shadow duration-300 p-7 sm:p-10 lg:p-12 space-y-10"
        >
          {/* Background & Career Focus */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-zinc-100 border border-zinc-200/80 flex items-center justify-center text-[#0A0A0A] shrink-0">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#0A0A0A]">
                Background &amp; Career Focus
              </h3>
            </div>
            <p className="text-base sm:text-lg text-zinc-600 leading-[1.75] max-w-[78ch]">
              I&apos;m a Computer Science and Engineering student passionate about Full Stack Development and Artificial Intelligence &amp; Machine Learning. I enjoy building interactive web applications, developing intelligent systems, and exploring technologies that turn innovative ideas into practical solutions.
            </p>
          </div>

          {/* What I Focus On — 3-Column Responsive Grid of Individual Skill Tags */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-zinc-100 border border-zinc-200/80 flex items-center justify-center text-[#0A0A0A] shrink-0">
                <Target className="w-4 h-4" aria-hidden="true" />
              </span>
              <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[#0A0A0A]">
                What I Focus On
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {FOCUS_ITEMS.map(({ label, Icon }, idx) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex items-center gap-3 px-4 py-3.5 rounded-xl bg-[#F7F8FA] border border-zinc-300/75 shadow-[0_0_16px_rgba(113,113,122,0.16)] hover:shadow-[0_0_24px_rgba(82,82,91,0.28)] hover:border-zinc-400 hover:bg-white hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span className="w-8 h-8 rounded-lg bg-white border border-zinc-200/80 flex items-center justify-center text-zinc-700 group-hover:text-[#0A0A0A] group-hover:border-zinc-300 transition-colors shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-[#0A0A0A] leading-snug">
                    {label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Subtle Divider */}
          <div className="border-t border-zinc-200/80" />

          {/* What Drives Me */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-zinc-100 border border-zinc-200/80 flex items-center justify-center text-[#0A0A0A] shrink-0">
                <Heart className="w-4 h-4" aria-hidden="true" />
              </span>
              <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[#0A0A0A]">
                What Drives Me
              </h3>
            </div>
            <p className="text-base sm:text-lg text-zinc-600 leading-[1.75] max-w-[78ch]">
              I am driven by curiosity, continuous learning, and the excitement of solving real-world problems through technology. I enjoy experimenting with new tools, collaborating on projects, participating in hackathons, and turning concepts into working applications.
            </p>
          </div>
        </motion.div>

        {/* 5. Engineering Practical Solutions Through Technology — Two-Column Layout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl bg-[#F1F2F5] border border-zinc-300/80 shadow-[0_0_32px_rgba(113,113,122,0.22)] hover:shadow-[0_0_44px_rgba(82,82,91,0.3)] transition-shadow duration-300 p-7 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Description */}
            <div className="lg:col-span-7 space-y-5">
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-[1.15] text-[#0A0A0A]">
                Engineering Practical Solutions Through Technology
              </h3>
              <p className="text-base sm:text-[17px] text-zinc-600 leading-[1.75]">
                My technical journey includes developing Java-based applications, building web interfaces, experimenting with ESP32-based IoT systems, and creating machine learning applications using deep learning and computer vision.
              </p>
              <p className="text-base sm:text-[17px] text-zinc-600 leading-[1.75]">
                I believe in learning by building, constantly improving my technical skills, and exploring how different technologies can work together to create meaningful solutions.
              </p>
            </div>

            {/* Right Column: Existing Verified Education Information */}
            <div className="lg:col-span-5 bg-white border border-zinc-300/80 rounded-2xl shadow-[0_0_28px_rgba(113,113,122,0.22)] hover:shadow-[0_0_38px_rgba(82,82,91,0.32)] transition-shadow duration-300 p-7 sm:p-8 space-y-5">
              <div className="flex items-center justify-between gap-4 border-b border-zinc-100 pb-4">
                <div className="flex items-center gap-2.5 text-sm font-medium text-[#0A0A0A]">
                  <span className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-700">
                    <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span>Education</span>
                </div>
                <span className="text-xs font-mono text-zinc-500 tabular-nums">
                  {ABOUT_CONTENT.education.period}
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="text-lg sm:text-xl font-semibold tracking-tight text-[#0A0A0A] leading-snug">
                  {ABOUT_CONTENT.education.institution}
                </h4>
                <p className="text-sm sm:text-base text-zinc-700">
                  {ABOUT_CONTENT.education.degree}
                </p>
              </div>

              <div className="pt-3 border-t border-zinc-100 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-600">
                <span className="font-mono text-[#0A0A0A] font-medium tabular-nums">
                  CGPA: {ABOUT_CONTENT.education.cgpa}
                </span>
                <span className="text-zinc-300" aria-hidden="true">·</span>
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 6. Perspective — 2x2 Grid of Numbered Cards (01–04) */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-1.5"
          >
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0A0A]">
              Perspective
            </h3>
            <p className="font-serif italic text-lg text-zinc-600">
              Interests, Journey &amp; Direction
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PERSPECTIVE_CARDS.map((card, idx) => (
              <motion.article
                key={card.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-white border border-zinc-300/80 rounded-2xl p-7 sm:p-8 shadow-[0_0_26px_rgba(113,113,122,0.2)] hover:border-zinc-400 hover:-translate-y-0.5 hover:shadow-[0_0_38px_rgba(82,82,91,0.32)] transition-all duration-200 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-medium text-zinc-500 tabular-nums">
                    {card.number}
                  </span>
                  <span className="h-px w-6 bg-zinc-300 group-hover:w-10 group-hover:bg-[#0A0A0A] transition-all duration-200" aria-hidden="true" />
                </div>

                <h4 className="text-xl font-semibold tracking-tight text-[#0A0A0A]">
                  {card.title}
                </h4>

                <p className="text-base text-zinc-600 leading-[1.7]">
                  {card.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
