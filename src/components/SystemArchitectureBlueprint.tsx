import {
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  Activity,
  Brain,
  Camera,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Database,
  Flame,
  Globe,
  LayoutDashboard,
  LayoutGrid,
  Monitor,
  Radio,
  Server,
  SlidersHorizontal,
  Sparkles,
  Zap,
} from 'lucide-react';
import type {
  ArchitectureNodeIcon,
  ProjectArchitecture,
} from '../data/portfolioData';

function renderNodeIcon(icon: ArchitectureNodeIcon) {
  const cls = 'w-5 h-5 text-[#0A0A0A]';
  switch (icon) {
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'monitor':
      return <Monitor className={cls} aria-hidden="true" />;
    case 'brain':
      return <Brain className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'dashboard':
      return <LayoutDashboard className={cls} aria-hidden="true" />;
    case 'camera':
      return <Camera className={cls} aria-hidden="true" />;
    case 'sliders':
      return <SlidersHorizontal className={cls} aria-hidden="true" />;
    case 'activity':
      return <Activity className={cls} aria-hidden="true" />;
    case 'radio':
      return <Radio className={cls} aria-hidden="true" />;
    case 'server':
      return <Server className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'globe':
      return <Globe className={cls} aria-hidden="true" />;
    case 'layout':
      return <LayoutGrid className={cls} aria-hidden="true" />;
    case 'flame':
      return <Flame className={cls} aria-hidden="true" />;
  }
}

interface SystemArchitectureBlueprintProps {
  architecture: ProjectArchitecture;
}

export function SystemArchitectureBlueprint({
  architecture,
}: SystemArchitectureBlueprintProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbDragRef = useRef<{
    active: boolean;
    startX: number;
    startScrollLeft: number;
  }>({ active: false, startX: 0, startScrollLeft: 0 });
  const canvasDragRef = useRef<{
    active: boolean;
    startX: number;
    startScrollLeft: number;
  }>({ active: false, startX: 0, startScrollLeft: 0 });

  const [isDraggingThumb, setIsDraggingThumb] = useState(false);
  const [isDraggingCanvas, setIsDraggingCanvas] = useState(false);
  const [scrollState, setScrollState] = useState({
    canScroll: false,
    atStart: true,
    atEnd: true,
    thumbWidthPct: 100,
    thumbLeftPct: 0,
  });

  const syncScrollMetrics = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);
    const canScroll = maxScroll > 4;
    const thumbWidthPct = canScroll
      ? Math.max(22, Math.min(100, (clientWidth / scrollWidth) * 100))
      : 100;
    const thumbLeftPct = canScroll
      ? (scrollLeft / maxScroll) * (100 - thumbWidthPct)
      : 0;

    setScrollState({
      canScroll,
      atStart: scrollLeft <= 4,
      atEnd: scrollLeft >= maxScroll - 4,
      thumbWidthPct,
      thumbLeftPct,
    });
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollLeft = 0;
    syncScrollMetrics();

    const rafId = window.requestAnimationFrame(() => syncScrollMetrics());
    const resizeObserver = new ResizeObserver(() => syncScrollMetrics());
    resizeObserver.observe(el);
    if (el.firstElementChild) {
      resizeObserver.observe(el.firstElementChild);
    }

    const onResize = () => syncScrollMetrics();
    window.addEventListener('resize', onResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [architecture, syncScrollMetrics]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 290, behavior: 'smooth' });
  };

  // Dragging directly on the architecture diagram canvas
  const handleCanvasPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el || !scrollState.canScroll || e.button !== 0) return;
    canvasDragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
    };
    setIsDraggingCanvas(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleCanvasPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!canvasDragRef.current.active) return;
    const el = scrollRef.current;
    if (!el) return;
    const deltaX = e.clientX - canvasDragRef.current.startX;
    el.scrollLeft = canvasDragRef.current.startScrollLeft - deltaX;
  };

  const handleCanvasPointerEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!canvasDragRef.current.active) return;
    canvasDragRef.current.active = false;
    setIsDraggingCanvas(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  // Dragging the scrollbar thumb
  const handleThumbPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const el = scrollRef.current;
    if (!el || !scrollState.canScroll || e.button !== 0) return;
    thumbDragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
    };
    setIsDraggingThumb(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleThumbPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!thumbDragRef.current.active) return;
    const el = scrollRef.current;
    const track = trackRef.current;
    if (!el || !track) return;

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    if (maxScroll <= 0) return;

    const trackWidth = track.clientWidth;
    const thumbWidthPx = (scrollState.thumbWidthPct / 100) * trackWidth;
    const usableTrackPx = Math.max(1, trackWidth - thumbWidthPx);
    const deltaX = e.clientX - thumbDragRef.current.startX;
    const scrollDelta = (deltaX / usableTrackPx) * maxScroll;

    el.scrollLeft = Math.max(
      0,
      Math.min(maxScroll, thumbDragRef.current.startScrollLeft + scrollDelta)
    );
  };

  const handleThumbPointerEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!thumbDragRef.current.active) return;
    thumbDragRef.current.active = false;
    setIsDraggingThumb(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  // Clicking anywhere on the scrollbar track jumps smoothly and lets user immediately drag
  const handleTrackPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    const track = trackRef.current;
    if (!el || !track || !scrollState.canScroll || e.button !== 0) return;

    const rect = track.getBoundingClientRect();
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const thumbWidthPx = (scrollState.thumbWidthPct / 100) * rect.width;
    const usableTrackPx = Math.max(1, rect.width - thumbWidthPx);
    const clickOffset = e.clientX - rect.left - thumbWidthPx / 2;
    const ratio = Math.max(0, Math.min(1, clickOffset / usableTrackPx));
    const nextScrollLeft = ratio * maxScroll;

    el.scrollLeft = nextScrollLeft;
    thumbDragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: nextScrollLeft,
    };
    setIsDraggingThumb(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  return (
    <div className="rounded-[22px] bg-[#E2E6EC]/85 border border-zinc-300/90 p-3.5 sm:p-5 shadow-[0_10px_30px_rgba(24,24,27,0.06)]">
      <div className="rounded-[16px] bg-[#ECEFF3]/90 border border-zinc-300/80 px-4 sm:px-6 py-5 space-y-5">
        {/* Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-dashed border-zinc-300">
          <div className="flex items-center gap-2.5 min-w-0">
            <Zap
              className="w-4 h-4 text-[#0A0A0A] shrink-0"
              aria-hidden="true"
            />
            <h4 className="font-mono text-xs sm:text-[14px] font-semibold text-[#0A0A0A] tracking-tight">
              {architecture.title}
            </h4>
          </div>

          <span className="inline-flex items-center px-3 py-1 rounded-md bg-white border border-zinc-200/90 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-600 shadow-2xs shrink-0">
            SYSTEM ARCHITECTURE BLUEPRINT
          </span>
        </div>

        {/* Draggable Horizontal Architecture Pipeline */}
        <div className="relative">
          <div
            ref={scrollRef}
            onScroll={syncScrollMetrics}
            onPointerDown={handleCanvasPointerDown}
            onPointerMove={handleCanvasPointerMove}
            onPointerUp={handleCanvasPointerEnd}
            onPointerCancel={handleCanvasPointerEnd}
            className={`overflow-x-auto pb-2 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
              scrollState.canScroll
                ? isDraggingCanvas
                  ? 'cursor-grabbing'
                  : 'cursor-grab'
                : ''
            }`}
          >
            <div className="inline-flex items-stretch min-w-full py-2 px-1">
              {architecture.nodes.map((node, index) => {
                const isLast = index === architecture.nodes.length - 1;
                return (
                  <div
                    key={`${node.label}-${index}`}
                    className="flex items-center shrink-0"
                  >
                    {/* Architecture Node Card */}
                    <div className="w-[158px] sm:w-[170px] min-h-[196px] rounded-2xl bg-white border border-zinc-200/90 shadow-[0_6px_22px_rgba(15,23,42,0.06)] px-3.5 py-5 flex flex-col items-center justify-between text-center gap-3.5 hover:border-zinc-400 hover:-translate-y-0.5 transition-all duration-200">
                      <div className="w-11 h-11 rounded-xl bg-[#E5E7EB]/85 border border-zinc-300/70 flex items-center justify-center shrink-0">
                        {renderNodeIcon(node.icon)}
                      </div>

                      <p className="font-mono text-xs sm:text-[13px] font-semibold text-[#0A0A0A] leading-snug">
                        {node.label}
                      </p>

                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#ECEEF2] border border-zinc-300/80 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-600">
                        {node.layer}
                      </span>
                    </div>

                    {/* Edge Connector to Next Node */}
                    {!isLast && (
                      <div className="w-[138px] sm:w-[154px] shrink-0 px-2 flex flex-col items-center justify-center gap-2">
                        {node.edgeToNext && (
                          <span className="px-2.5 py-1 rounded-md bg-white/95 border border-zinc-200/90 font-mono text-[10px] text-zinc-700 text-center leading-tight shadow-2xs">
                            {node.edgeToNext}
                          </span>
                        )}
                        <svg
                          viewBox="0 0 56 14"
                          className="w-12 h-3.5 text-[#0A0A0A]"
                          fill="none"
                          aria-hidden="true"
                        >
                          <line
                            x1="2"
                            y1="7"
                            x2="49"
                            y2="7"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                          />
                          <polyline
                            points="44,2.5 51,7 44,11.5"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Draggable Scroll Track & Navigation Controls */}
        <div className="flex items-center gap-3">
          <div
            ref={trackRef}
            role="scrollbar"
            aria-orientation="horizontal"
            aria-label="Scroll system architecture diagram"
            aria-valuenow={Math.round(scrollState.thumbLeftPct)}
            aria-valuemin={0}
            aria-valuemax={100}
            onPointerDown={handleTrackPointerDown}
            onPointerMove={handleThumbPointerMove}
            onPointerUp={handleThumbPointerEnd}
            onPointerCancel={handleThumbPointerEnd}
            className={`relative flex-1 h-3 rounded-full bg-zinc-200/95 overflow-hidden border border-zinc-300/80 touch-none select-none ${
              scrollState.canScroll ? 'cursor-pointer' : ''
            }`}
          >
            <div
              onPointerDown={handleThumbPointerDown}
              onPointerMove={handleThumbPointerMove}
              onPointerUp={handleThumbPointerEnd}
              onPointerCancel={handleThumbPointerEnd}
              className={`absolute top-0 bottom-0 rounded-full transition-colors ${
                scrollState.canScroll
                  ? isDraggingThumb
                    ? 'bg-[#18181B] cursor-grabbing'
                    : 'bg-zinc-400/90 hover:bg-zinc-500 cursor-grab'
                  : 'bg-zinc-400/60'
              }`}
              style={{
                width: `${scrollState.thumbWidthPct}%`,
                left: `${scrollState.thumbLeftPct}%`,
              }}
            />
          </div>

          {scrollState.canScroll && (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => scrollByStep(-1)}
                disabled={scrollState.atStart}
                aria-label="Scroll architecture diagram left"
                className="w-7 h-7 rounded-lg bg-white border border-zinc-300/90 flex items-center justify-center text-[#0A0A0A] hover:border-[#0A0A0A] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByStep(1)}
                disabled={scrollState.atEnd}
                aria-label="Scroll architecture diagram right"
                className="w-7 h-7 rounded-lg bg-white border border-zinc-300/90 flex items-center justify-center text-[#0A0A0A] hover:border-[#0A0A0A] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Blueprint Footer Caption & Validation Status */}
        <div className="pt-3.5 border-t border-zinc-300/80 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] sm:text-xs text-zinc-600">
            {architecture.caption}
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-xs font-medium text-[#18181B]">
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#0A0A0A] shrink-0"
              aria-hidden="true"
            />
            <span>{architecture.statusText}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
