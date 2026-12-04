import { useRef } from 'react';
import { motion, useInView, useScroll, useSpring } from 'motion/react';
import {
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  Code2,
  Layers,
  MapPin,
  Palette,
  Presentation,
  Sparkles,
  Trophy,
  Users,
  Wrench,
} from 'lucide-react';
import { ExperienceItem, VERIFIED_EXPERIENCE } from '../data/portfolioData';

const QIXARC_RESPONSIBILITIES = [
  {
    title: 'UI & Visual Design:',
    description:
      'Creating clean, modern, and visually appealing interfaces with a focus on user experience and design consistency.',
    Icon: Palette,
  },
  {
    title: 'Frontend Development:',
    description:
      'Building responsive and interactive web interfaces using modern frontend technologies.',
    Icon: Code2,
  },
  {
    title: 'Design to Development:',
    description:
      'Transforming design concepts into functional, accessible, and user-friendly digital experiences.',
    Icon: Layers,
  },
  {
    title: 'Problem Solving & Collaboration:',
    description:
      'Working collaboratively, exploring creative solutions, and continuously improving design and development workflows.',
    Icon: Users,
  },
] as const;

const QIXARC_SKILLS = [
  'UI Design',
  'Web Design',
  'Frontend Development',
  'Responsive Design',
  'User Experience',
  'Interface Development',
  'Creative Problem Solving',
  'Team Collaboration',
] as const;

function getCategoryIcon(category: ExperienceItem['category']) {
  const props = { className: 'w-3.5 h-3.5', 'aria-hidden': true as const };
  switch (category) {
    case 'Hackathon':
      return <Trophy {...props} />;
    case 'Competition':
      return <Award {...props} />;
    case 'Presentation':
      return <Presentation {...props} />;
    case 'Workshop':
      return <Wrench {...props} />;
  }
}

function TimelineEntryNode({
  item,
  index,
}: {
  item: ExperienceItem;
  index: number;
}) {
  const nodeRef = useRef<HTMLDivElement>(null);
  const isActive = useInView(nodeRef, { amount: 0.35 });
  const isLeft = index % 2 === 0;
  const numberLabel = String(index + 1).padStart(2, '0');

  return (
    <div
      ref={nodeRef}
      className="relative grid grid-cols-1 lg:grid-cols-2 items-start lg:items-center"
    >
      {/* Numbered Circular Timeline Marker (Left rail on mobile, Center axis on desktop) */}
      <div
        className="absolute left-5 sm:left-6 lg:left-1/2 -translate-x-1/2 top-7 lg:top-1/2 lg:-translate-y-1/2 z-20"
        aria-hidden="true"
      >
        <motion.div
          animate={{
            scale: isActive ? 1.12 : 1,
          }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-mono text-xs font-semibold tabular-nums border-2 transition-colors duration-300 ${
            isActive
              ? 'bg-[#0A0A0A] text-white border-[#0A0A0A] shadow-[0_0_24px_rgba(10,10,10,0.28)]'
              : 'bg-white text-zinc-500 border-zinc-300 shadow-sm'
          }`}
        >
          {numberLabel}
        </motion.div>
      </div>

      {/* Desktop horizontal connector hairline from center marker to card */}
      <div
        aria-hidden="true"
        className={`hidden lg:block absolute top-1/2 -translate-y-1/2 h-px w-10 z-10 transition-colors duration-300 ${
          isActive ? 'bg-[#0A0A0A]/70' : 'bg-zinc-300'
        } ${isLeft ? 'right-1/2 mr-[22px]' : 'left-1/2 ml-[22px]'}`}
      />

      {/* Left Column Slot (card on even indices 0, 2, 4; bold editorial milestone callout on desktop for odd indices) */}
      <div
        className={`${
          isLeft
            ? 'pl-14 sm:pl-16 lg:pl-0 lg:pr-14'
            : 'hidden lg:flex lg:justify-end lg:pr-14'
        }`}
      >
        {isLeft ? (
          <TimelineCard
            item={item}
            numberLabel={numberLabel}
            isActive={isActive}
          />
        ) : (
          <TimelineSideLabel
            item={item}
            numberLabel={numberLabel}
            isActive={isActive}
            align="right"
          />
        )}
      </div>

      {/* Right Column Slot (card on odd indices 1, 3; bold editorial milestone callout on desktop for even indices) */}
      <div
        className={`${
          !isLeft
            ? 'pl-14 sm:pl-16 lg:pl-14'
            : 'hidden lg:flex lg:justify-start lg:pl-14'
        }`}
      >
        {!isLeft ? (
          <TimelineCard
            item={item}
            numberLabel={numberLabel}
            isActive={isActive}
          />
        ) : (
          <TimelineSideLabel
            item={item}
            numberLabel={numberLabel}
            isActive={isActive}
            align="left"
          />
        )}
      </div>
    </div>
  );
}

function TimelineSideLabel({
  item,
  numberLabel,
  isActive,
  align,
}: {
  item: ExperienceItem;
  numberLabel: string;
  isActive: boolean;
  align: 'left' | 'right';
}) {
  const isRight = align === 'right';
  return (
    <motion.div
      initial={{ opacity: 0, x: isRight ? -16 : 16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`max-w-md space-y-2.5 transition-opacity duration-300 ${
        isRight ? 'text-right' : 'text-left'
      } ${isActive ? 'opacity-100' : 'opacity-85'}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border transition-colors duration-300 ${
          isActive
            ? 'bg-[#0A0A0A] text-white border-[#0A0A0A] shadow-[0_0_20px_rgba(10,10,10,0.18)]'
            : 'bg-white/95 text-[#0A0A0A] border-zinc-300/90 shadow-sm'
        }`}
      >
        {getCategoryIcon(item.category)}
        <span className="font-mono text-xs sm:text-sm font-semibold tracking-wide tabular-nums">
          {numberLabel} — {item.category}
        </span>
      </div>

      <p className="text-xl xl:text-2xl font-semibold tracking-tight text-[#0A0A0A] leading-snug">
        {item.durationOrFormat}
      </p>

      <p
        className={`inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-zinc-700 leading-relaxed ${
          isRight ? 'justify-end' : 'justify-start'
        }`}
      >
        {!isRight && (
          <MapPin className="w-4 h-4 shrink-0 text-zinc-500" aria-hidden="true" />
        )}
        <span>{item.organization}</span>
        {isRight && (
          <MapPin className="w-4 h-4 shrink-0 text-zinc-500" aria-hidden="true" />
        )}
      </p>
    </motion.div>
  );
}

function TimelineCard({
  item,
  numberLabel,
  isActive,
}: {
  item: ExperienceItem;
  numberLabel: string;
  isActive: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`group w-full bg-white/95 backdrop-blur-sm rounded-2xl border p-6 sm:p-8 transition-all duration-300 hover:-translate-y-0.5 ${
        isActive
          ? 'border-zinc-400/90 shadow-[0_0_34px_rgba(113,113,122,0.24)]'
          : 'border-zinc-300/75 shadow-[0_0_20px_rgba(113,113,122,0.14)] hover:border-zinc-400 hover:shadow-[0_0_32px_rgba(82,82,91,0.24)]'
      }`}
    >
      {/* Top Category Badge & Index */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-zinc-200/70">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F1F2F5] border border-zinc-300/90 text-xs sm:text-sm font-semibold text-[#0A0A0A]">
          {getCategoryIcon(item.category)}
          <span>{item.category}</span>
        </span>
        <span className="font-mono text-xs sm:text-sm font-medium text-zinc-600 tabular-nums">
          {numberLabel} — {item.category}
        </span>
      </div>

      {/* Activity Title, Organization & Event Name */}
      <div className="pt-5 space-y-2">
        <p className="text-sm sm:text-base font-semibold text-zinc-800">
          {item.durationOrFormat}
        </p>
        <p className="inline-flex items-center gap-1.5 text-sm text-zinc-600 font-medium">
          <MapPin className="w-4 h-4 shrink-0 text-zinc-500" aria-hidden="true" />
          <span>{item.organization}</span>
        </p>
        <h3 className="pt-1 text-2xl sm:text-[1.7rem] font-semibold tracking-tight text-[#0A0A0A]">
          {item.title}
        </h3>
      </div>

      {/* Exact Achievement & Learning Points */}
      <ul className="mt-5 pt-4 border-t border-zinc-100 space-y-2.5 text-sm sm:text-[15px] text-zinc-600 leading-relaxed">
        {item.bullets.map((bullet, bIdx) => (
          <li key={bIdx} className="flex items-start gap-2.5">
            <CheckCircle2
              className="w-4 h-4 mt-0.5 text-zinc-400 group-hover:text-zinc-700 transition-colors shrink-0"
              aria-hidden="true"
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

export function ExperiencePage() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 68%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="scroll-mt-16 portfolio-gray-canvas border-b border-zinc-300/70 py-14 sm:py-20"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Professional Experience Block (QixArc) */}
        <div className="max-w-[1120px] mx-auto pb-20 sm:pb-24 border-b border-zinc-300/70">
          <motion.header
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-2xl mx-auto space-y-4 pb-12"
          >
            <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold tracking-tight leading-[1.08] text-[#0A0A0A]">
              Professional Experience
            </h2>
            <p className="text-base sm:text-lg font-normal text-zinc-700 leading-relaxed">
              Creative design and development contributions through user-focused design, web development, and collaborative engineering.
            </p>
          </motion.header>

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white/95 backdrop-blur-sm border border-zinc-300/80 rounded-2xl shadow-[0_0_36px_rgba(113,113,122,0.22)] hover:shadow-[0_0_46px_rgba(82,82,91,0.3)] transition-shadow duration-300 p-7 sm:p-10 lg:p-12 space-y-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#F1F2F5] border border-zinc-300/80 flex items-center justify-center text-[#0A0A0A] shrink-0">
                  <Building2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#0A0A0A]">
                      QixArc
                    </h3>
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F1F2F5] border border-zinc-300/80 text-xs font-medium text-zinc-700 whitespace-nowrap">
                      Industry Experience
                    </span>
                  </div>
                  <p className="text-base sm:text-lg font-medium text-zinc-700">
                    Designer &amp; Developer
                  </p>
                </div>
              </div>

              <div className="self-start sm:self-auto shrink-0">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0A0A0A] text-white text-xs font-mono tracking-wide whitespace-nowrap">
                  <Calendar className="w-3.5 h-3.5 text-zinc-300" aria-hidden="true" />
                  <span>Present</span>
                </span>
              </div>
            </div>

            <div className="border-t border-zinc-200/80" />

            <p className="text-base sm:text-[17px] text-zinc-600 leading-[1.78]">
              Contributing as a Designer and Developer at QixArc, combining creative thinking with technical skills to design engaging digital experiences and develop functional web solutions. Involved in transforming ideas into visually appealing, user-friendly interfaces while focusing on usability, responsiveness, and overall application quality.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-zinc-700 shrink-0" aria-hidden="true" />
                <h4 className="text-xs sm:text-sm font-mono font-medium tracking-[0.12em] text-[#0A0A0A] uppercase">
                  KEY RESPONSIBILITIES &amp; CONTRIBUTIONS
                </h4>
              </div>

              <ul className="space-y-4">
                {QIXARC_RESPONSIBILITIES.map(({ title, description, Icon }) => (
                  <li
                    key={title}
                    className="flex items-start gap-3.5 text-sm sm:text-base text-zinc-600 leading-relaxed"
                  >
                    <span className="mt-0.5 w-8 h-8 rounded-lg bg-[#F7F8FA] border border-zinc-200/90 flex items-center justify-center text-zinc-700 shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <p className="pt-0.5">
                      <strong className="font-semibold text-[#0A0A0A]">
                        {title}
                      </strong>{' '}
                      <span>{description}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-zinc-200/80" />

            <div className="space-y-4">
              <h4 className="text-xs font-mono font-medium tracking-[0.14em] text-zinc-500 uppercase">
                TECHNOLOGIES &amp; CREATIVE SKILLS
              </h4>
              <div className="flex flex-wrap items-center gap-2.5">
                {QIXARC_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#F7F8FA] border border-zinc-300/80 text-xs sm:text-sm font-medium text-zinc-700 hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        </div>

        {/* 02 · Experience & Journey — Interactive Vertical Scrolling Timeline */}
        <div className="max-w-[1200px] mx-auto pt-20 sm:pt-24">
          <motion.header
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-3xl mx-auto space-y-4 pb-16 sm:pb-20"
          >
            <p className="text-xs font-mono font-medium text-zinc-500 tracking-wider">
              02 · Experience &amp; Journey
            </p>
            <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] font-semibold tracking-tight leading-[1.08] text-[#0A0A0A]">
              Hackathons, presentations, and hands-on technical workshops.
            </h2>
            <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl mx-auto">
              Verified national-level competitions, industrial solution presentations, and intensive engineering training programs.
            </p>
          </motion.header>

          {/* Continuous Interactive Vertical Timeline */}
          <div ref={timelineRef} className="relative py-4">
            {/* Background Timeline Spine */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-5 sm:left-6 lg:left-1/2 lg:-translate-x-1/2 w-[2px] bg-zinc-300/80 rounded-full"
            />

            {/* Scroll-Animated Progressive Spine Fill */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScaleY }}
              className="absolute top-0 bottom-0 left-5 sm:left-6 lg:left-1/2 lg:-translate-x-1/2 w-[2px] bg-[#0A0A0A] origin-top rounded-full z-10"
            />

            {/* Five Alternating Timeline Entries */}
            <div className="space-y-12 sm:space-y-14 lg:space-y-16">
              {VERIFIED_EXPERIENCE.map((item, idx) => (
                <TimelineEntryNode key={item.id} item={item} index={idx} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
