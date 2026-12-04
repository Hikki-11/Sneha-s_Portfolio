import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, Maximize2, RotateCcw, Upload, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  CertificationItem,
  VERIFIED_EXPERIENCE,
} from '../data/portfolioData';
import { usePortfolioCustomization } from '../context/PortfolioMediaContext';

function CertificateCard({
  cert,
  imageSrc,
  onUpload,
  onReset,
  onInspect,
}: {
  cert: CertificationItem;
  imageSrc: string | null;
  onUpload: (dataUrl: string) => void;
  onReset: () => void;
  onInspect: () => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpload(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <article className="group flex flex-col bg-[#FAFAFA] border border-zinc-200/90 rounded-2xl overflow-hidden hover:border-[#0A0A0A] transition-colors duration-300">
      {/* Replaceable Certificate Visual Frame */}
      <div className="relative aspect-[16/10] bg-[#111112] overflow-hidden border-b border-zinc-200/70">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={`${cert.title} certificate`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover grayscale contrast-110 group-hover:scale-[1.03] transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full p-6 flex flex-col justify-between relative bg-gradient-to-br from-[#141416] via-[#0B0B0C] to-[#19191B] text-white">
            <div className="pointer-events-none absolute inset-3 border border-white/15 rounded-lg" />
            <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <span>{cert.issuer}</span>
              <span>CERTIFICATE PLACEHOLDER</span>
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

        {/* Interactive Replace / Inspect Overlay Controls */}
        <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="sr-only"
            aria-label={`Upload image for ${cert.title}`}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-black/75 hover:bg-black text-white text-[11px] font-medium border border-white/20 backdrop-blur-md transition-colors cursor-pointer"
            title="Upload certificate image preview"
          >
            <Upload className="w-3 h-3" aria-hidden="true" />
            <span>{imageSrc ? 'Replace' : 'Add Image'}</span>
          </button>
          {imageSrc && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-black/75 hover:bg-black text-white border border-white/20 backdrop-blur-md transition-colors cursor-pointer"
              aria-label={`Reset image for ${cert.title}`}
              title="Reset certificate placeholder"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onInspect}
            className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-black/75 hover:bg-black text-white border border-white/20 backdrop-blur-md transition-colors cursor-pointer"
            aria-label={`Inspect ${cert.title}`}
            title="Inspect certificate"
          >
            <Maximize2 className="w-3 h-3" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Certificate Details */}
      <div className="p-6 space-y-2 flex-1 flex flex-col justify-between bg-white">
        <div className="space-y-1.5">
          <p className="text-xs font-mono text-zinc-500">{cert.issuer}</p>
          <h4 className="text-lg font-semibold tracking-tight text-[#0A0A0A]">
            {cert.title}
          </h4>
        </div>
        <p className="text-sm text-zinc-600 pt-2">{cert.focus}</p>
      </div>
    </article>
  );
}

export function AchievementsPage() {
  const { certificateImages, setCertificateImage } =
    usePortfolioCustomization();
  const [inspectCert, setInspectCert] = useState<CertificationItem | null>(null);

  return (
    <section
      id="achievements"
      className="scroll-mt-16 bg-[#F7F8FA] border-b border-zinc-300/70 py-14 sm:py-20"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <header className="max-w-3xl space-y-4 pb-12 border-b border-zinc-200/80">
          <p className="text-xs font-mono text-zinc-500 tracking-wide">
            05 · Recognition &amp; Credentials
          </p>
          <h2 className="text-[clamp(2.25rem,4.6vw,3.75rem)] font-semibold tracking-tight leading-[1.06] text-[#0A0A0A]">
            Achievements, certifications, and competitive milestones.
          </h2>
        </header>

        {/* Verified Achievements */}
        <div className="pt-14 pb-20 border-b border-zinc-200/80">
          <div className="pb-8">
            <p className="text-xs font-mono text-zinc-500">Highlights</p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0A0A]">
              Achievements
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ACHIEVEMENTS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="p-7 rounded-2xl bg-[#FAFAFA] border border-zinc-200/90 space-y-3"
              >
                <span className="text-xs font-mono text-zinc-400 tabular-nums">
                  {item.index}
                </span>
                <h4 className="text-xl font-semibold tracking-tight text-[#0A0A0A]">
                  {item.title}
                </h4>
                <p className="text-base text-zinc-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Certifications with Replaceable Image Placeholders */}
        <div className="pt-16 pb-20 border-b border-zinc-200/80">
          <div className="pb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono text-zinc-500">
                Verified Credentials
              </p>
              <h3 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0A0A]">
                Certifications
              </h3>
            </div>
            <p className="text-xs text-zinc-500 max-w-md">
              Each certificate card includes a replaceable image slot—upload a preview directly or set <code className="font-mono">imageUrl</code> in <code className="font-mono">portfolioData.ts</code>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CERTIFICATIONS.map((cert) => (
              <CertificateCard
                key={cert.id}
                cert={cert}
                imageSrc={certificateImages[cert.id] || cert.imageUrl}
                onUpload={(dataUrl) => setCertificateImage(cert.id, dataUrl)}
                onReset={() => setCertificateImage(cert.id, null)}
                onInspect={() => setInspectCert(cert)}
              />
            ))}
          </div>
        </div>

        {/* Separate Timeline for Workshops & Hackathon Participation */}
        <div className="pt-16">
          <div className="pb-10">
            <p className="text-xs font-mono text-zinc-500">
              Participation Timeline
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0A0A]">
              Workshops &amp; Hackathon Participation
            </h3>
          </div>

          <div className="divide-y divide-zinc-200/80 border-t border-zinc-200/80">
            {VERIFIED_EXPERIENCE.map((entry, idx) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <div className="md:col-span-3 flex items-center gap-2 text-xs font-mono text-zinc-500">
                  <span className="tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.category}</span>
                </div>
                <div className="md:col-span-4">
                  <h4 className="text-lg font-semibold text-[#0A0A0A]">
                    {entry.title}
                  </h4>
                  <p className="text-sm text-zinc-500 mt-0.5">
                    {entry.organization}
                  </p>
                </div>
                <div className="md:col-span-5 text-sm text-zinc-600 leading-relaxed">
                  <p className="font-medium text-zinc-800 mb-1">
                    {entry.durationOrFormat}
                  </p>
                  <p>{entry.bullets[0]}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Certificate Lightbox Modal */}
      <AnimatePresence>
        {inspectCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspectCert(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-2xl border border-zinc-200"
            >
              <div className="px-6 py-4 border-b border-zinc-200 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-zinc-500">
                    {inspectCert.issuer}
                  </p>
                  <h3 className="text-lg font-semibold text-[#0A0A0A]">
                    {inspectCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectCert(null)}
                  aria-label="Close certificate preview"
                  className="w-9 h-9 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-[#0A0A0A] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 bg-zinc-50">
                {certificateImages[inspectCert.id] || inspectCert.imageUrl ? (
                  <img
                    src={
                      certificateImages[inspectCert.id] ||
                      inspectCert.imageUrl ||
                      ''
                    }
                    alt={`${inspectCert.title} full preview`}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[65vh] object-contain rounded-lg bg-white border border-zinc-200"
                  />
                ) : (
                  <div className="aspect-[16/10] w-full rounded-xl bg-[#0D0D0F] text-white p-10 flex flex-col justify-between border border-zinc-800">
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                      <span>{inspectCert.issuer}</span>
                      <span>REPLACEABLE CERTIFICATE SLOT</span>
                    </div>
                    <div className="space-y-2">
                      <p className="font-serif italic text-3xl sm:text-4xl text-white">
                        {inspectCert.title}
                      </p>
                      <p className="text-sm text-zinc-400">
                        {inspectCert.focus} · Awarded to Sneha R
                      </p>
                    </div>
                    <p className="text-xs text-zinc-500">
                      Use the &ldquo;Add Image&rdquo; button on the certificate card to upload a scan or set imageUrl in src/data/portfolioData.ts.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
