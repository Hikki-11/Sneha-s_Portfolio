import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  Layers,
  Layout,
  Search,
  Wrench,
  X,
} from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/portfolioData';

function renderCategoryIcon(iconName: SkillCategory['iconName']) {
  const props = { className: 'w-4 h-4 text-zinc-700', 'aria-hidden': true as const };
  switch (iconName) {
    case 'code':
      return <Code2 {...props} />;
    case 'layout':
      return <Layout {...props} />;
    case 'database':
      return <Database {...props} />;
    case 'brain':
      return <Brain {...props} />;
    case 'cloud':
      return <Cloud {...props} />;
    case 'cpu':
      return <Cpu {...props} />;
    case 'wrench':
      return <Wrench {...props} />;
    case 'layers':
      return <Layers {...props} />;
  }
}

export function SkillsPage() {
  const [query, setQuery] = useState('');

  const filteredCategories = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return SKILL_CATEGORIES;

    return SKILL_CATEGORIES.map((category) => {
      const titleMatch = category.title.toLowerCase().includes(normalized);
      const matchingSkills = category.skills.filter((skill) =>
        skill.toLowerCase().includes(normalized)
      );
      if (titleMatch) return category;
      if (matchingSkills.length > 0) {
        return { ...category, skills: matchingSkills };
      }
      return null;
    }).filter((item): item is SkillCategory => item !== null);
  }, [query]);

  return (
    <section
      id="skills"
      className="scroll-mt-16 portfolio-gray-canvas border-b border-zinc-300/70 py-14 sm:py-20"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-zinc-200/80">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-mono text-zinc-500 tracking-wide">
              04 · Technical Capabilities · {SKILL_CATEGORIES.length} Domains
            </p>
            <h2 className="text-[clamp(2.25rem,4.6vw,3.75rem)] font-semibold tracking-tight leading-[1.06] text-[#0A0A0A]">
              Languages, frameworks, embedded systems, and core engineering foundations.
            </h2>
          </div>

          {/* Functional Skill Filter Input */}
          <div className="w-full lg:w-80 relative">
            <Search
              className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter skills (e.g. Java, ESP32, Snowflake)"
              aria-label="Filter technical skills"
              className="w-full pl-11 pr-10 py-3 rounded-full bg-white border border-zinc-200 text-sm text-[#0A0A0A] placeholder:text-zinc-400 focus:outline-none focus:border-[#0A0A0A] transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear skill filter"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-[#0A0A0A] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </header>

        {/* Categorized Skills Grid */}
        {filteredCategories.length === 0 ? (
          <div className="py-20 text-center space-y-3">
            <p className="text-lg font-medium text-[#0A0A0A]">
              No matching skills found for &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-sm text-zinc-600 underline hover:text-[#0A0A0A] cursor-pointer"
            >
              Reset filter
            </button>
          </div>
        ) : (
          <div className="pt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredCategories.map((category, idx) => (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: (idx % 2) * 0.04 }}
                className="group p-8 rounded-2xl bg-white border border-zinc-200/90 hover:border-[#0A0A0A] transition-colors duration-300 flex flex-col justify-between space-y-6"
              >
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-zinc-100">
                  <div className="space-y-1.5">
                    <span className="text-xs font-mono text-zinc-400 tabular-nums">
                      {category.index}
                    </span>
                    <h3 className="text-xl font-semibold tracking-tight text-[#0A0A0A]">
                      {category.title}
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center shrink-0 group-hover:bg-zinc-200/80 transition-colors">
                    {renderCategoryIcon(category.iconName)}
                  </div>
                </div>

                <ul className="divide-y divide-zinc-100">
                  {category.skills.map((skill, sIdx) => (
                    <li
                      key={`${category.id}-${skill}-${sIdx}`}
                      className="py-2.5 flex items-center justify-between text-[15px] text-zinc-700 group-hover:text-[#0A0A0A] transition-colors"
                    >
                      <span>{skill}</span>
                      <span
                        className="text-xs font-mono text-zinc-300 group-hover:text-zinc-500 transition-colors tabular-nums"
                        aria-hidden="true"
                      >
                        {String(sIdx + 1).padStart(2, '0')}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
