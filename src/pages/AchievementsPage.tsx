import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Award,
  Clock,
  Code2,
  Cpu,
  Database,
  FileText,
  Lightbulb,
  Loader2,
  Presentation,
  Sparkles,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  CertificationItem,
  VERIFIED_EXPERIENCE,
} from '../data/portfolioData';
import { usePortfolioCustomization } from '../context/PortfolioMediaContext';
import {
  prewarmPdfAllPagesFromUrl,
  renderPdfFirstPagePreviewFromUrl,
  StoredCertificatePdf,
} from '../utils/certificatePdfStore';
import { CertificatePdfViewerModal } from '../components/CertificatePdfViewerModal';

interface EditorialAchievement {
  id: string;
  number: string;
  category: string;
  title: string;
  boldHighlight?: string;
  description: string;
  featured?: boolean;
  icon: 'trophy' | 'code' | 'users' | 'lightbulb';
  imageUrl?: string | null;
}

const MEDIA_WAVE_IMAGE_URL =
  ACHIEVEMENTS.find((item) => item.id === 'media-wave')?.imageUrl || null;

const FEATURED_ACHIEVEMENT: EditorialAchievement = {
  id: 'media-wave',
  number: 'FEATURED RECOGNITION',
  category: 'National Hackathon Recognition',
  title: "Media Wave Recognition at HACKXTREME'26",
  boldHighlight: "HACKXTREME'26",
  description:
    "Recognized by Media Wave at HACKXTREME'26 for technical performance and shortlisted for an internship opportunity.",
  featured: true,
  icon: 'trophy',
  imageUrl: MEDIA_WAVE_IMAGE_URL,
};

const SECONDARY_ACHIEVEMENTS: EditorialAchievement[] = [
  {
    id: 'leetcode',
    number: '01',
    category: 'Algorithmic Practice',
    title: 'Consistent Algorithmic Problem Solving',
    description:
      'Consistently solving LeetCode problems to improve algorithmic thinking.',
    icon: 'code',
  },
  {
    id: 'ieee',
    number: '02',
    category: 'Professional Membership',
    title: 'IEEE Association Membership',
    description: 'Active member of IEEE Association.',
    icon: 'users',
  },
  {
    id: 'ideathons',
    number: '03',
    category: 'Collaborative Engineering',
    title: 'Ideathons & Collaborative Builds',
    description:
      'Participated in ideathons and team-based technical projects.',
    icon: 'lightbulb',
  },
];

function renderAchievementIcon(
  icon: EditorialAchievement['icon'],
  className = 'w-4 h-4 text-[#0A0A0A]'
) {
  switch (icon) {
    case 'trophy':
      return <Trophy className={className} aria-hidden="true" />;
    case 'code':
      return <Code2 className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className={className} aria-hidden="true" />;
  }
}

function CertificateCard({
  cert,
  pdfs,
  fallbackImageSrc,
  onInspect,
}: {
  cert: CertificationItem;
  pdfs: StoredCertificatePdf[];
  fallbackImageSrc: string | null;
  onInspect: () => void;
}) {
  const [staticPreview, setStaticPreview] = useState<{
    previewDataUrl: string;
    pageCount: number;
  } | null>(null);
  const [loadingStaticPreview, setLoadingStaticPreview] = useState(
    Boolean(cert.pdfUrl)
  );

  useEffect(() => {
    let active = true;
    if (!cert.pdfUrl) {
      setStaticPreview(null);
      setLoadingStaticPreview(false);
      return;
    }

    setLoadingStaticPreview(true);
    renderPdfFirstPagePreviewFromUrl(cert.pdfUrl)
      .then((res) => {
        if (active) {
          setStaticPreview(res);
          setLoadingStaticPreview(false);
        }
      })
      .catch(() => {
        if (active) {
          setLoadingStaticPreview(false);
        }
      });

    return () => {
      active = false;
    };
  }, [cert.pdfUrl]);

  const primaryStoredPdf = !cert.pdfUrl ? pdfs[0] || null : null;
  const hasPdf = Boolean(cert.pdfUrl || primaryStoredPdf);
  const previewSrc =
    staticPreview?.previewDataUrl ||
    primaryStoredPdf?.previewDataUrl ||
    fallbackImageSrc;
  const pageCount =
    staticPreview?.pageCount || primaryStoredPdf?.pageCount || null;

  const handlePrewarmPriority = () => {
    if (cert.pdfUrl) {
      void prewarmPdfAllPagesFromUrl(cert.pdfUrl, true);
    }
  };

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onInspect}
      onMouseEnter={handlePrewarmPriority}
      onPointerDown={handlePrewarmPriority}
      onFocus={handlePrewarmPriority}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onInspect();
        }
      }}
      aria-label={
        hasPdf
          ? `Open ${cert.title} PDF certificate`
          : `View ${cert.title} credential`
      }
      className="group flex flex-col bg-white border border-zinc-200/90 rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-1 hover:border-[#0A0A0A] hover:shadow-[0_14px_34px_-12px_rgba(24,24,27,0.12)] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
    >
      {/* Certificate Preview Frame */}
      <div className="relative aspect-[16/10] bg-[#111112] overflow-hidden border-b border-zinc-200/80">
        {previewSrc ? (
          <div className="w-full h-full bg-[#F3F4F6] p-2 flex items-center justify-center">
            <img
              src={previewSrc}
              alt={`${cert.title} certificate preview`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain rounded-sm shadow-sm group-hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
        ) : (
          <div className="w-full h-full p-6 flex flex-col justify-between relative bg-gradient-to-br from-[#141416] via-[#0B0B0C] to-[#19191B] text-white">
            <div className="pointer-events-none absolute inset-3 border border-white/15 rounded-lg" />
            <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <span>{cert.issuer}</span>
              <span>VERIFIED</span>
            </div>

            <div className="relative z-10 my-auto py-3">
              <p className="font-serif italic text-xl sm:text-2xl text-white/95 leading-snug">
                {cert.title}
              </p>
              <p className="mt-1.5 text-xs text-zinc-400">{cert.focus}</p>
            </div>

            <div className="relative z-10 flex items-center justify-between text-[11px] text-zinc-500">
              <span>Awarded to Sneha R</span>
              <Award className="w-4 h-4 text-zinc-400" aria-hidden="true" />
            </div>
          </div>
        )}

        {/* Subtle loading overlay while rendering static PDF thumbnail */}
        {loadingStaticPreview && !previewSrc && (
          <div className="absolute inset-0 z-20 bg-[#111112]/80 flex flex-col items-center justify-center gap-2 text-white">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span className="text-[11px] font-mono text-zinc-300">
              Loading preview...
            </span>
          </div>
        )}

        {/* PDF Badge */}
        {hasPdf && (
          <div className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 text-white text-[10px] font-mono tracking-wider backdrop-blur-md border border-white/15">
            <FileText className="w-3 h-3" aria-hidden="true" />
            <span>
              {!cert.pdfUrl && pdfs.length > 1
                ? `${pdfs.length} PDFs`
                : pageCount
                  ? `PDF · ${pageCount}P`
                  : 'PDF'}
            </span>
          </div>
        )}
      </div>

      {/* Certificate Details */}
      <div className="p-6 space-y-3 flex-1 flex flex-col justify-between bg-white">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-mono text-zinc-500">{cert.issuer}</p>
            <ArrowUpRight
              className="w-4 h-4 text-zinc-400 group-hover:text-[#0A0A0A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0"
              aria-hidden="true"
            />
          </div>
          <h4 className="text-lg font-semibold tracking-tight text-[#0A0A0A]">
            {cert.title}
          </h4>
          <p className="text-sm text-zinc-600 pt-1">{cert.focus}</p>
        </div>

        <div className="pt-3 border-t border-zinc-100 flex items-center justify-between gap-2 text-[11px] font-mono">
          <span className="text-zinc-500">
            {hasPdf ? 'PDF Certificate' : 'Verified Credential'}
          </span>
          <span className="text-[#0A0A0A] font-medium shrink-0 group-hover:underline">
            {hasPdf ? 'Open PDF' : 'View Details'}
          </span>
        </div>
      </div>
    </article>
  );
}

export function AchievementsPage() {
  const { certificateImages, certificatePdfs } = usePortfolioCustomization();
  const [inspectCert, setInspectCert] = useState<CertificationItem | null>(null);
  const [selectedAchievement, setSelectedAchievement] =
    useState<EditorialAchievement | null>(null);
  const [participationFilter, setParticipationFilter] = useState<
    'All' | 'Hackathon' | 'Competition' | 'Presentation' | 'Workshop'
  >('All');

  // Preload and decode the HackXtreme'26 certificate image in the background so it renders instantaneously on click
  useEffect(() => {
    if (!MEDIA_WAVE_IMAGE_URL) return;
    const preloaded = new Image();
    preloaded.decoding = 'async';
    preloaded.src = MEDIA_WAVE_IMAGE_URL;
    if (typeof preloaded.decode === 'function') {
      preloaded.decode().catch(() => {
        // Ignore decode errors
      });
    }
    return () => {
      // Keep cached in browser HTTP/image cache
    };
  }, []);

  const filteredParticipation =
    participationFilter === 'All'
      ? VERIFIED_EXPERIENCE
      : VERIFIED_EXPERIENCE.filter((e) => e.category === participationFilter);

  const participationStats = [
    {
      label: 'Total Events',
      value: String(VERIFIED_EXPERIENCE.length).padStart(2, '0'),
    },
    {
      label: 'Hackathons & Competitions',
      value: String(
        VERIFIED_EXPERIENCE.filter(
          (e) => e.category === 'Hackathon' || e.category === 'Competition'
        ).length
      ).padStart(2, '0'),
    },
    {
      label: 'Technical Workshops',
      value: String(
        VERIFIED_EXPERIENCE.filter((e) => e.category === 'Workshop').length
      ).padStart(2, '0'),
    },
    {
      label: 'Idea Presentations',
      value: String(
        VERIFIED_EXPERIENCE.filter((e) => e.category === 'Presentation').length
      ).padStart(2, '0'),
    },
  ];

  const renderParticipationIcon = (id: string, category: string) => {
    const cls = 'w-4 h-4 text-[#0A0A0A]';
    if (id === 'snowflake-workshop') return <Database className={cls} aria-hidden="true" />;
    if (id === 'iot-workshop') return <Cpu className={cls} aria-hidden="true" />;
    if (category === 'Hackathon') return <Trophy className={cls} aria-hidden="true" />;
    if (category === 'Competition') return <Sparkles className={cls} aria-hidden="true" />;
    return <Presentation className={cls} aria-hidden="true" />;
  };

  const getCleanParticipationBullets = (
    bullets: string[],
    durationOrFormat: string
  ) => {
    const normalizedDuration = durationOrFormat.trim().toLowerCase().replace(/\.$/, '');
    const filtered = bullets.filter(
      (b) => b.trim().toLowerCase().replace(/\.$/, '') !== normalizedDuration
    );
    return filtered.length > 0 ? filtered : bullets;
  };

  useEffect(() => {
    if (!selectedAchievement && !inspectCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedAchievement(null);
        setInspectCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedAchievement, inspectCert]);

  return (
    <section
      id="achievements"
      className="scroll-mt-16 portfolio-gray-canvas border-b border-zinc-300/70 py-16 sm:py-24"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="pb-12 border-b border-zinc-300/70 text-center"
        >
          <div className="max-w-4xl mx-auto space-y-3.5">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-zinc-500">
              05 — Recognition &amp; Credentials
            </p>
            <h2 className="text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold tracking-tight leading-[1.1] text-[#0A0A0A]">
              Achievements, certifications, and competitive milestones.
            </h2>
          </div>
        </motion.header>

        {/* Editorial Achievements Showcase */}
        <div className="pt-14 pb-20 border-b border-zinc-300/70 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1.5">
              <p className="text-xs font-mono uppercase tracking-[0.16em] text-zinc-500">
                Highlights
              </p>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0A0A]">
                Achievements
              </h3>
            </div>
            <p className="font-mono text-xs text-zinc-500">
              Select any milestone to view details
            </p>
          </div>

          {/* Featured Achievement Card */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            role="button"
            tabIndex={0}
            onClick={() => setSelectedAchievement(FEATURED_ACHIEVEMENT)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedAchievement(FEATURED_ACHIEVEMENT);
              }
            }}
            aria-label={`Inspect featured achievement: ${FEATURED_ACHIEVEMENT.title}`}
            className="group relative rounded-xl bg-[#EAECEF]/90 border border-zinc-300/90 p-7 sm:p-10 lg:p-12 cursor-pointer transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#0A0A0A] hover:shadow-[0_18px_44px_-14px_rgba(24,24,27,0.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
          >
            <div className="flex items-start justify-between gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-zinc-300/90 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0A]">
                  <Trophy className="w-3.5 h-3.5 text-[#0A0A0A]" aria-hidden="true" />
                  <span>FEATURED RECOGNITION</span>
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                  {FEATURED_ACHIEVEMENT.category}
                </span>
              </div>

              <span className="w-10 h-10 rounded-full bg-white border border-zinc-300/90 group-hover:border-[#0A0A0A] group-hover:bg-[#0A0A0A] group-hover:text-white flex items-center justify-center text-[#0A0A0A] transition-colors duration-300 shrink-0">
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>

            <div className="mt-8 sm:mt-10 max-w-4xl space-y-4">
              <h4 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-medium tracking-tight leading-[1.18] text-[#0A0A0A]">
                Media Wave Recognition at{' '}
                <strong className="font-bold tracking-tight">
                  HACKXTREME&apos;26
                </strong>
              </h4>
              <p className="text-base sm:text-lg text-zinc-700 leading-relaxed max-w-3xl">
                {FEATURED_ACHIEVEMENT.description}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-zinc-300/80 flex items-center justify-between text-xs font-mono text-zinc-500">
              <span className="uppercase tracking-[0.14em]">
                {FEATURED_ACHIEVEMENT.imageUrl
                  ? 'CERTIFICATE ATTACHED'
                  : 'VIEW RECOGNITION DETAILS'}
              </span>
              <span className="text-[#0A0A0A] font-medium group-hover:underline">
                View Certificate
              </span>
            </div>
          </motion.article>

          {/* Refined 2-Column Grid for Remaining Achievements (01, 02, 03) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SECONDARY_ACHIEVEMENTS.map((item, idx) => {
              const isFullSpanOnDesktop = idx === 2;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.45,
                    delay: 0.08 + idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedAchievement(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedAchievement(item);
                    }
                  }}
                  aria-label={`Inspect achievement ${item.number}: ${item.title}`}
                  className={`group rounded-xl bg-white border border-zinc-200/90 p-7 sm:p-8 flex flex-col justify-between gap-6 cursor-pointer transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#0A0A0A] hover:shadow-[0_14px_34px_-12px_rgba(24,24,27,0.1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] ${
                    isFullSpanOnDesktop ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-lg bg-[#F1F2F5] border border-zinc-200/90 flex items-center justify-center shrink-0 group-hover:border-zinc-400 transition-colors">
                        {renderAchievementIcon(item.icon)}
                      </span>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                        <span className="text-[#0A0A0A] font-semibold tabular-nums">
                          {item.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.category}</span>
                      </div>
                    </div>

                    <ArrowUpRight
                      className="w-4 h-4 text-zinc-400 group-hover:text-[#0A0A0A] transition-all duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 mt-1"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="space-y-2.5 max-w-3xl">
                    <h4 className="text-xl sm:text-[1.35rem] font-semibold tracking-tight text-[#0A0A0A] leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Certifications (View-Only) */}
        <div className="pt-16 pb-20 border-b border-zinc-300/70">
          <div className="pb-8">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-zinc-500">
              Verified Credentials
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0A0A]">
              Certifications
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CERTIFICATIONS.map((cert) => (
              <CertificateCard
                key={cert.id}
                cert={cert}
                pdfs={certificatePdfs[cert.id] || []}
                fallbackImageSrc={
                  cert.pdfUrl
                    ? null
                    : certificateImages[cert.id] || cert.imageUrl
                }
                onInspect={() => setInspectCert(cert)}
              />
            ))}
          </div>
        </div>

        {/* Workshops & Hackathon Participation — Framed Cool-Gray Visual Showcase */}
        <div className="pt-16">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#ECEEF2]/95 via-[#E4E7ED]/95 to-[#DCDFE7]/95 backdrop-blur-md border border-zinc-300/95 p-7 sm:p-10 lg:p-12 shadow-[0_28px_72px_-20px_rgba(24,24,27,0.18),0_0_48px_-8px_rgba(113,113,122,0.22),inset_0_1px_0_rgba(255,255,255,0.85)] space-y-10">
            {/* Subtle Atmospheric Gray Ambient Glow Orbs */}
            <div
              className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-white/55 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-28 -right-24 w-96 h-96 rounded-full bg-zinc-400/20 blur-3xl"
              aria-hidden="true"
            />

            {/* Section Header inside Box */}
            <div className="relative z-10 flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-8 border-b border-zinc-300/90">
              <div className="space-y-2.5 min-w-0">
                <p className="text-xs sm:text-sm font-mono font-semibold uppercase tracking-[0.18em] text-zinc-700">
                  Participation
                </p>
                <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A0A0A]">
                  Workshops &amp; Hackathon Participation
                </h3>
                <p className="text-base sm:text-lg text-zinc-700 max-w-2xl leading-relaxed pt-1">
                  Hands-on technical immersion across national hackathons, innovation presentations, cloud data warehousing, and embedded IoT engineering tracks.
                </p>
              </div>

              {/* Interactive Single-Row Horizontal Category Filter Bar */}
              <div
                className="inline-flex flex-nowrap items-center gap-1 bg-white/85 p-1.5 rounded-xl border border-zinc-300/90 shadow-sm shrink-0 self-start xl:self-end max-w-full overflow-x-auto"
                role="tablist"
                aria-label="Filter participation by category"
              >
                {(
                  [
                    'All',
                    'Hackathon',
                    'Competition',
                    'Presentation',
                    'Workshop',
                  ] as const
                ).map((tab) => {
                  const isActive = participationFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setParticipationFilter(tab)}
                      className={`whitespace-nowrap shrink-0 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-mono font-medium transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-[#0A0A0A] text-white shadow-sm'
                          : 'text-zinc-700 hover:text-[#0A0A0A] hover:bg-zinc-200/70'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Visual Overview Metrics Strip */}
            <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
              {participationStats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  className="rounded-xl bg-gradient-to-br from-white/90 to-[#F3F5F8]/90 border border-zinc-300/85 px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-3 shadow-[0_8px_22px_-12px_rgba(24,24,27,0.12)]"
                >
                  <span className="text-sm font-mono font-medium text-zinc-700 leading-snug">
                    {stat.label}
                  </span>
                  <span className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0A0A] tabular-nums">
                    {stat.value}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Enhanced Bento Participation Cards */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredParticipation.map((entry, idx) => {
                const originalIndex =
                  VERIFIED_EXPERIENCE.findIndex((item) => item.id === entry.id) +
                  1;
                const cleanBullets = getCleanParticipationBullets(
                  entry.bullets,
                  entry.durationOrFormat
                );
                const isFeaturedCard =
                  participationFilter === 'All' && idx === 0;

                return (
                  <motion.article
                    key={entry.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.42,
                      delay: idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#0A0A0A] hover:shadow-[0_22px_48px_-14px_rgba(24,24,27,0.18),0_0_28px_-6px_rgba(113,113,122,0.2)] flex flex-col justify-between gap-6 p-7 sm:p-9 ${
                      isFeaturedCard
                        ? 'md:col-span-2 bg-gradient-to-br from-[#F7F8FA] via-[#EEF0F4] to-[#E5E8EE] border-zinc-400/75 shadow-[0_14px_34px_-14px_rgba(24,24,27,0.12)]'
                        : 'bg-gradient-to-br from-white via-[#F9FAFC] to-[#F1F3F7] border-zinc-300/85 shadow-[0_10px_28px_-14px_rgba(24,24,27,0.1)]'
                    }`}
                  >
                    {/* Subtle Hover Top Hairline Accent */}
                    <div
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-[#0A0A0A] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"
                      aria-hidden="true"
                    />

                    {/* Card Top Metadata Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <span className="w-11 h-11 rounded-xl bg-white border border-zinc-300/90 group-hover:border-[#0A0A0A] flex items-center justify-center shrink-0 transition-colors duration-300 shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
                          {renderParticipationIcon(entry.id, entry.category)}
                        </span>
                        <div className="flex items-center gap-2 font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-zinc-700">
                          <span className="text-[#0A0A0A] tabular-nums">
                            {String(originalIndex).padStart(2, '0')}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{entry.category}</span>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-zinc-300/90 font-mono text-xs sm:text-[13px] font-medium text-zinc-800 shadow-xs">
                        <Clock className="w-3.5 h-3.5 text-zinc-600" aria-hidden="true" />
                        <span>{entry.durationOrFormat}</span>
                      </span>
                    </div>

                    {/* Title, Organization & Highlights */}
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-2xl sm:text-[1.7rem] font-semibold tracking-tight text-[#0A0A0A] leading-snug">
                          {entry.title}
                        </h4>
                        <p className="text-base sm:text-[1.05rem] font-medium text-zinc-700 mt-1.5">
                          {entry.organization}
                        </p>
                      </div>

                      <ul
                        className={`grid gap-3 pt-1 ${
                          isFeaturedCard
                            ? 'grid-cols-1 sm:grid-cols-2'
                            : 'grid-cols-1'
                        }`}
                      >
                        {cleanBullets.map((bullet, bulletIdx) => (
                          <li
                            key={bulletIdx}
                            className="flex items-start gap-3 text-base sm:text-[1.05rem] text-zinc-800 leading-relaxed"
                          >
                            <span
                              className="mt-2.5 w-2 h-2 rounded-full bg-zinc-500 group-hover:bg-[#0A0A0A] transition-colors shrink-0"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Editorial Achievement Detail Modal */}
      <AnimatePresence>
        {selectedAchievement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            onClick={() => setSelectedAchievement(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="achievement-modal-title"
              initial={{ opacity: 0, y: 8, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.985 }}
              transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white rounded-xl border border-zinc-200 shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="px-6 sm:px-8 py-5 border-b border-zinc-200 flex items-center justify-between gap-4 bg-[#F7F8FA]">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-white border border-zinc-200/90 flex items-center justify-center shrink-0">
                    {renderAchievementIcon(selectedAchievement.icon)}
                  </span>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-600">
                    <span className="text-[#0A0A0A] font-semibold">
                      {selectedAchievement.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedAchievement.category}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedAchievement(null)}
                  aria-label="Close achievement details"
                  className="w-9 h-9 rounded-full bg-white border border-zinc-200 hover:border-[#0A0A0A] flex items-center justify-center text-[#0A0A0A] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-6">
                <div className="space-y-3">
                  <h3
                    id="achievement-modal-title"
                    className="text-2xl sm:text-3xl font-semibold tracking-tight leading-snug text-[#0A0A0A]"
                  >
                    {selectedAchievement.featured ? (
                      <>
                        Media Wave Recognition at{' '}
                        <strong className="font-bold">HACKXTREME&apos;26</strong>
                      </>
                    ) : (
                      selectedAchievement.title
                    )}
                  </h3>
                  <p className="text-base text-zinc-700 leading-relaxed">
                    {selectedAchievement.description}
                  </p>
                </div>

                {/* Permanent Certificate Preview (when available) */}
                <div className="pt-4 border-t border-zinc-200 space-y-4">
                  {selectedAchievement.imageUrl && (
                    <div className="rounded-lg overflow-hidden border border-zinc-200 bg-[#F3F4F6] p-2">
                      <img
                        src={selectedAchievement.imageUrl}
                        alt={`Certificate for ${selectedAchievement.title}`}
                        referrerPolicy="no-referrer"
                        loading="eager"
                        decoding="sync"
                        className="w-full max-h-[54vh] object-contain rounded-sm"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                      Category: {selectedAchievement.category}
                    </span>
                    {selectedAchievement.imageUrl && (
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0A0A0A]">
                        Verified Certificate
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Read-Only PDF Certificate Viewer Modal */}
      <CertificatePdfViewerModal
        cert={inspectCert}
        pdfs={inspectCert ? certificatePdfs[inspectCert.id] || [] : []}
        fallbackImageSrc={
          inspectCert && !inspectCert.pdfUrl
            ? certificateImages[inspectCert.id] || inspectCert.imageUrl
            : null
        }
        onClose={() => setInspectCert(null)}
      />
    </section>
  );
}
