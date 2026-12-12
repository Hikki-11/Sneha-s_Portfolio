import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import {
  Award,
  FileText,
  Loader2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CertificationItem } from '../data/portfolioData';
import {
  getCachedPdfPagesFromUrl,
  loadPdfDocumentFromBlob,
  loadPdfDocumentFromUrl,
  prewarmPdfAllPagesFromUrl,
  StoredCertificatePdf,
  subscribePdfPagesFromUrl,
} from '../utils/certificatePdfStore';

interface PdfPageCanvasProps {
  pdfDoc: PDFDocumentProxy;
  pageNumber: number;
  zoom: number;
  cachedPageImageUrl?: string | null;
}

function PdfPageCanvas({
  pdfDoc,
  pageNumber,
  zoom,
  cachedPageImageUrl,
}: PdfPageCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rendering, setRendering] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let activeRenderTask: { cancel: () => void; promise: Promise<void> } | null =
      null;

    async function renderPage() {
      setRendering(true);
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const containerTargetWidth = Math.min(880, window.innerWidth - 64);
        const fitScale = containerTargetWidth / baseViewport.width;
        const displayScale = Math.max(0.5, fitScale * zoom);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        const cssViewport = page.getViewport({ scale: displayScale });
        const renderViewport = page.getViewport({ scale: displayScale * dpr });

        canvas.width = Math.floor(renderViewport.width);
        canvas.height = Math.floor(renderViewport.height);
        canvas.style.width = `${Math.floor(cssViewport.width)}px`;
        canvas.style.height = `${Math.floor(cssViewport.height)}px`;

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const renderTask = page.render({
          canvasContext: ctx,
          viewport: renderViewport,
          canvas,
        });
        activeRenderTask = renderTask;
        await renderTask.promise;
      } catch {
        // Ignore cancellation errors on rapid zoom/close
      } finally {
        if (!cancelled) {
          setRendering(false);
        }
      }
    }

    renderPage();

    return () => {
      cancelled = true;
      if (activeRenderTask) {
        try {
          activeRenderTask.cancel();
        } catch {
          // Ignore cancel errors
        }
      }
    };
  }, [pdfDoc, pageNumber, zoom]);

  const showPlaceholder = Boolean(cachedPageImageUrl) && rendering;
  const scaledMaxWidth = Math.round(
    Math.min(880, typeof window !== 'undefined' ? window.innerWidth - 64 : 880) *
      zoom
  );

  return (
    <div className="relative flex flex-col items-center">
      <div className="relative bg-white rounded-lg border border-zinc-300/80 shadow-[0_12px_36px_-10px_rgba(10,10,10,0.18)] overflow-hidden flex items-center justify-center">
        <canvas
          ref={canvasRef}
          className={
            showPlaceholder
              ? 'absolute opacity-0 pointer-events-none'
              : 'block max-w-none'
          }
        />
        {showPlaceholder ? (
          <img
            src={cachedPageImageUrl!}
            alt={`Page ${pageNumber}`}
            decoding="sync"
            style={{ width: `${scaledMaxWidth}px` }}
            className="block max-w-none h-auto bg-white"
          />
        ) : (
          rendering && (
            <div className="min-h-[260px] min-w-[260px] flex items-center justify-center bg-white/80">
              <Loader2 className="w-5 h-5 animate-spin text-zinc-700" />
            </div>
          )
        )}
      </div>
      {pdfDoc.numPages > 1 && (
        <span className="mt-2 text-[11px] font-mono text-zinc-500">
          Page {pageNumber} of {pdfDoc.numPages}
        </span>
      )}
    </div>
  );
}

interface CertificatePdfViewerModalProps {
  cert: CertificationItem | null;
  pdfs: StoredCertificatePdf[];
  fallbackImageSrc?: string | null;
  onClose: () => void;
}

export function CertificatePdfViewerModal({
  cert,
  pdfs,
  fallbackImageSrc,
  onClose,
}: CertificatePdfViewerModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [loadingDoc, setLoadingDoc] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const staticPdfUrl = cert?.pdfUrl || null;
  const activeStoredPdf = !staticPdfUrl ? pdfs[activeIndex] || null : null;
  const hasPdf = Boolean(staticPdfUrl || activeStoredPdf);

  const [cachedStaticState, setCachedStaticState] = useState<{
    url: string | null;
    pages: Record<number, string>;
    pageCount: number | null;
  }>(() => {
    if (!staticPdfUrl) return { url: null, pages: {}, pageCount: null };
    const snap = getCachedPdfPagesFromUrl(staticPdfUrl);
    return { url: staticPdfUrl, pages: snap.pages, pageCount: snap.pageCount };
  });

  useEffect(() => {
    setActiveIndex(0);
    setZoom(1);
    setLoadError(null);
  }, [cert?.id]);

  useEffect(() => {
    if (activeIndex >= pdfs.length && pdfs.length > 0) {
      setActiveIndex(pdfs.length - 1);
    }
  }, [pdfs.length, activeIndex]);

  // Synchronously pull already-cached pages for static PDFs and stream any remaining pages at high priority
  useEffect(() => {
    if (!staticPdfUrl) {
      setCachedStaticState({ url: null, pages: {}, pageCount: null });
      return;
    }

    const initial = getCachedPdfPagesFromUrl(staticPdfUrl);
    setCachedStaticState({
      url: staticPdfUrl,
      pages: initial.pages,
      pageCount: initial.pageCount,
    });

    const unsubscribe = subscribePdfPagesFromUrl(
      staticPdfUrl,
      (pageNum, imageUrl, totalPages) => {
        setCachedStaticState((prev) => {
          if (prev.url !== staticPdfUrl) return prev;
          return {
            url: staticPdfUrl,
            pageCount: totalPages,
            pages: { ...prev.pages, [pageNum]: imageUrl },
          };
        });
      }
    );

    prewarmPdfAllPagesFromUrl(staticPdfUrl, true).catch(() => {
      setLoadError('Could not load this certificate PDF.');
    });

    return () => {
      unsubscribe();
    };
  }, [staticPdfUrl]);

  // For static PDFs at default 100% zoom, we display pre-rendered 1400px crisp images instantaneously.
  // Only load live pdfjs vector document when zooming (zoom !== 1) or for local Blob PDFs.
  const needsLivePdfDoc = Boolean(
    activeStoredPdf?.pdfBlob || (staticPdfUrl && zoom !== 1)
  );

  useEffect(() => {
    let cancelled = false;
    let destroyLoadedDoc: (() => Promise<void>) | null = null;

    if (!needsLivePdfDoc) {
      setPdfDoc(null);
      setLoadingDoc(false);
      return;
    }

    setPdfDoc(null);
    setLoadingDoc(true);
    setLoadError(null);

    const loadPromise = staticPdfUrl
      ? loadPdfDocumentFromUrl(staticPdfUrl)
      : loadPdfDocumentFromBlob(activeStoredPdf!.pdfBlob);

    loadPromise
      .then(({ doc, destroy }) => {
        if (cancelled) {
          void destroy();
          return;
        }
        destroyLoadedDoc = destroy;
        setPdfDoc(doc);
        setLoadingDoc(false);
      })
      .catch(() => {
        if (!cancelled) {
          setLoadError('Could not load this certificate PDF.');
          setLoadingDoc(false);
        }
      });

    return () => {
      cancelled = true;
      if (destroyLoadedDoc) {
        void destroyLoadedDoc();
      }
    };
  }, [staticPdfUrl, activeStoredPdf, needsLivePdfDoc]);

  // Synchronous snapshot on the exact render when cert changes so page 1..N appear on frame 0
  const effectiveStaticSnapshot =
    staticPdfUrl && cachedStaticState.url === staticPdfUrl
      ? cachedStaticState
      : staticPdfUrl
        ? { url: staticPdfUrl, ...getCachedPdfPagesFromUrl(staticPdfUrl) }
        : { url: null, pages: {}, pageCount: null };

  const pageCount =
    pdfDoc?.numPages ||
    effectiveStaticSnapshot.pageCount ||
    activeStoredPdf?.pageCount ||
    null;

  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-pdf-viewer-title"
            initial={{ opacity: 0, scale: 0.985, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.985, y: 6 }}
            transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[92vh] bg-white rounded-2xl overflow-hidden shadow-2xl border border-zinc-200 flex flex-col"
          >
            {/* Modal Header */}
            <div className="px-5 sm:px-7 py-4 border-b border-zinc-200 bg-[#F7F8FA] flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                  <span>{cert.issuer}</span>
                  {hasPdf && pageCount && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#0A0A0A] font-semibold">
                        PDF · {pageCount}{' '}
                        {pageCount === 1 ? 'Page' : 'Pages'}
                      </span>
                    </>
                  )}
                </div>
                <h3
                  id="cert-pdf-viewer-title"
                  className="text-lg sm:text-xl font-semibold tracking-tight text-[#0A0A0A] truncate mt-0.5"
                >
                  {cert.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate viewer"
                className="w-9 h-9 rounded-full bg-white border border-zinc-200 hover:border-[#0A0A0A] flex items-center justify-center text-[#0A0A0A] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Read-Only PDF Controls Toolbar */}
            {hasPdf && (
              <div className="px-5 sm:px-7 py-3 border-b border-zinc-200 bg-white flex flex-wrap items-center justify-between gap-3 shrink-0">
                <div className="flex flex-wrap items-center gap-2 min-w-0">
                  {!staticPdfUrl && pdfs.length > 1 ? (
                    pdfs.map((pdf, idx) => (
                      <button
                        key={pdf.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer max-w-[200px] ${
                          idx === activeIndex
                            ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                            : 'bg-[#F4F5F7] text-zinc-700 border-zinc-200 hover:border-zinc-400'
                        }`}
                        title={pdf.fileName}
                      >
                        <FileText className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">
                          {pdf.fileName.replace(/\.pdf$/i, '')}
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-600 min-w-0">
                      <FileText className="w-3.5 h-3.5 text-[#0A0A0A] shrink-0" />
                      <span className="truncate max-w-[260px] sm:max-w-[380px]">
                        {cert.focus}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center rounded-full border border-zinc-200 bg-[#F7F8FA] p-0.5">
                    <button
                      type="button"
                      onClick={() =>
                        setZoom((z) =>
                          Math.max(0.6, Number((z - 0.2).toFixed(2)))
                        )
                      }
                      aria-label="Zoom out"
                      className="w-7 h-7 rounded-full hover:bg-white flex items-center justify-center text-zinc-700 cursor-pointer"
                    >
                      <ZoomOut className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setZoom(1)}
                      className="px-2 text-[11px] font-mono text-zinc-700 hover:text-[#0A0A0A] cursor-pointer tabular-nums"
                      title="Reset zoom"
                    >
                      {Math.round(zoom * 100)}%
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setZoom((z) =>
                          Math.min(2.2, Number((z + 0.2).toFixed(2)))
                        )
                      }
                      aria-label="Zoom in"
                      className="w-7 h-7 rounded-full hover:bg-white flex items-center justify-center text-zinc-700 cursor-pointer"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Document Viewport */}
            <div className="flex-1 overflow-auto bg-[#ECEEF1] p-4 sm:p-8">
              {loadError ? (
                <div className="min-h-[300px] flex flex-col items-center justify-center gap-2 text-center">
                  <p className="text-sm text-zinc-700">{loadError}</p>
                </div>
              ) : staticPdfUrl && zoom === 1 ? (
                effectiveStaticSnapshot.pageCount ? (
                  <div className="flex flex-col items-center gap-6">
                    {Array.from(
                      { length: effectiveStaticSnapshot.pageCount },
                      (_, i) => i + 1
                    ).map((pageNum) => {
                      const imgSrc = effectiveStaticSnapshot.pages[pageNum];
                      return (
                        <div
                          key={`${cert.id}-static-page-${pageNum}`}
                          className="relative flex flex-col items-center"
                        >
                          <div className="relative bg-white rounded-lg border border-zinc-300/80 shadow-[0_12px_36px_-10px_rgba(10,10,10,0.18)] overflow-hidden">
                            {imgSrc ? (
                              <img
                                src={imgSrc}
                                alt={`${cert.title} — Page ${pageNum}`}
                                loading="eager"
                                decoding="sync"
                                className="block max-w-full w-[min(880px,calc(100vw-64px))] h-auto bg-white"
                              />
                            ) : (
                              <div className="w-[min(880px,calc(100vw-64px))] aspect-[16/11] bg-white flex items-center justify-center">
                                <Loader2 className="w-5 h-5 animate-spin text-zinc-500" />
                              </div>
                            )}
                          </div>
                          {effectiveStaticSnapshot.pageCount! > 1 && (
                            <span className="mt-2 text-[11px] font-mono text-zinc-500">
                              Page {pageNum} of {effectiveStaticSnapshot.pageCount}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="min-h-[360px] flex flex-col items-center justify-center gap-3 text-zinc-600">
                    <Loader2 className="w-7 h-7 animate-spin text-[#0A0A0A]" />
                    <p className="text-sm font-mono">Opening PDF document...</p>
                  </div>
                )
              ) : pdfDoc ? (
                <div className="flex flex-col items-center gap-6">
                  {Array.from({ length: pdfDoc.numPages }, (_, i) => i + 1).map(
                    (pageNum) => (
                      <PdfPageCanvas
                        key={`${cert.id}-${activeStoredPdf?.id || 'static'}-${pageNum}`}
                        pdfDoc={pdfDoc}
                        pageNumber={pageNum}
                        zoom={zoom}
                        cachedPageImageUrl={
                          effectiveStaticSnapshot.pages[pageNum] ||
                          (pageNum === 1 ? activeStoredPdf?.previewDataUrl : null)
                        }
                      />
                    )
                  )}
                </div>
              ) : loadingDoc && effectiveStaticSnapshot.pageCount ? (
                <div className="flex flex-col items-center gap-6">
                  {Array.from(
                    { length: effectiveStaticSnapshot.pageCount },
                    (_, i) => i + 1
                  ).map((pageNum) => {
                    const imgSrc = effectiveStaticSnapshot.pages[pageNum];
                    if (!imgSrc) return null;
                    const scaledWidth = Math.round(
                      Math.min(
                        880,
                        typeof window !== 'undefined'
                          ? window.innerWidth - 64
                          : 880
                      ) * zoom
                    );
                    return (
                      <div
                        key={`${cert.id}-zoom-fallback-${pageNum}`}
                        className="relative flex flex-col items-center"
                      >
                        <div className="relative bg-white rounded-lg border border-zinc-300/80 shadow-[0_12px_36px_-10px_rgba(10,10,10,0.18)] overflow-hidden">
                          <img
                            src={imgSrc}
                            alt={`${cert.title} — Page ${pageNum}`}
                            decoding="sync"
                            style={{ width: `${scaledWidth}px` }}
                            className="block max-w-none h-auto bg-white"
                          />
                        </div>
                        {effectiveStaticSnapshot.pageCount! > 1 && (
                          <span className="mt-2 text-[11px] font-mono text-zinc-500">
                            Page {pageNum} of {effectiveStaticSnapshot.pageCount}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : loadingDoc ? (
                <div className="min-h-[360px] flex flex-col items-center justify-center gap-3 text-zinc-600">
                  <Loader2 className="w-7 h-7 animate-spin text-[#0A0A0A]" />
                  <p className="text-sm font-mono">Opening PDF document...</p>
                </div>
              ) : fallbackImageSrc ? (
                <div className="flex justify-center">
                  <img
                    src={fallbackImageSrc}
                    alt={`${cert.title} certificate`}
                    referrerPolicy="no-referrer"
                    className="max-h-[68vh] object-contain rounded-lg bg-white border border-zinc-200 shadow-md"
                  />
                </div>
              ) : (
                <div className="max-w-2xl mx-auto rounded-2xl bg-[#111112] text-white p-8 sm:p-10 border border-zinc-800 flex flex-col justify-between gap-8">
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                    <span>{cert.issuer}</span>
                    <span>VERIFIED CREDENTIAL</span>
                  </div>

                  <div className="space-y-2.5">
                    <p className="font-serif italic text-3xl sm:text-4xl text-white">
                      {cert.title}
                    </p>
                    <p className="text-sm text-zinc-400">{cert.focus}</p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-zinc-400">
                    <span>Awarded to Sneha R</span>
                    <Award className="w-4 h-4 text-zinc-300" aria-hidden="true" />
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
