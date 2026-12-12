import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label, [role="button"], [role="tab"], [tabindex]:not([tabindex="-1"]), .cursor-pointer';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const coarseTouchQuery = window.matchMedia(
      '(hover: none) and (pointer: coarse)'
    );
    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    const evaluate = () => {
      const shouldDisable =
        coarseTouchQuery.matches || reducedMotionQuery.matches;
      setEnabled(!shouldDisable);
    };

    evaluate();
    coarseTouchQuery.addEventListener('change', evaluate);
    reducedMotionQuery.addEventListener('change', evaluate);
    return () => {
      coarseTouchQuery.removeEventListener('change', evaluate);
      reducedMotionQuery.removeEventListener('change', evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const ringEl = ringRef.current;
    const dotEl = dotRef.current;
    if (!ringEl || !dotEl) return;

    let visible = false;
    let hovering = false;
    let pressed = false;
    let onDark = false;
    let lastTouchTime = 0;

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let ringScale = 1;
    let dotScale = 1;

    let rafId = 0;
    let lastTime = performance.now();

    const applyVisualState = () => {
      ringEl.style.opacity = visible ? '1' : '0';
      dotEl.style.opacity = visible ? '1' : '0';

      if (onDark) {
        ringEl.style.borderColor = hovering
          ? 'rgba(255, 255, 255, 0.95)'
          : 'rgba(255, 255, 255, 0.72)';
        ringEl.style.backgroundColor = hovering
          ? 'rgba(255, 255, 255, 0.14)'
          : 'rgba(255, 255, 255, 0.04)';
        dotEl.style.backgroundColor = '#FAFAFA';
      } else {
        ringEl.style.borderColor = hovering
          ? 'rgba(24, 24, 27, 0.92)'
          : 'rgba(24, 24, 27, 0.62)';
        ringEl.style.backgroundColor = hovering
          ? 'rgba(24, 24, 27, 0.07)'
          : 'rgba(255, 255, 255, 0.12)';
        dotEl.style.backgroundColor = '#18181B';
      }
    };

    const syncSurfaceState = (el: Element | null, forceApply = false) => {
      const nextHovering = Boolean(el?.closest(INTERACTIVE_SELECTOR));
      const nextOnDark = Boolean(
        el?.closest(
          '.bg-\\[\\#050505\\], .bg-\\[\\#0A0A0A\\], .bg-\\[\\#18181B\\], [data-cursor-theme="dark"]'
        )
      );

      if (forceApply || nextHovering !== hovering || nextOnDark !== onDark) {
        hovering = nextHovering;
        onDark = nextOnDark;
        applyVisualState();
      }
    };

    const updateTargetFromEvent = (
      clientX: number,
      clientY: number,
      target: EventTarget | null
    ) => {
      targetX = clientX;
      targetY = clientY;

      let becameVisible = false;
      if (!visible) {
        ringX = clientX;
        ringY = clientY;
        visible = true;
        becameVisible = true;
      }

      const el = target instanceof Element ? target : null;
      syncSurfaceState(el, becameVisible);
    };

    const handleScroll = () => {
      if (!visible) return;
      const el = document.elementFromPoint(targetX, targetY);
      syncSurfaceState(el);
    };

    const handleTouchStart = () => {
      lastTouchTime = performance.now();
      if (visible) {
        visible = false;
        applyVisualState();
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        lastTouchTime = performance.now();
        if (visible) {
          visible = false;
          applyVisualState();
        }
        return;
      }
      updateTargetFromEvent(e.clientX, e.clientY, e.target);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (performance.now() - lastTouchTime < 800) return;
      updateTargetFromEvent(e.clientX, e.clientY, e.target);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pressed = true;
      updateTargetFromEvent(e.clientX, e.clientY, e.target);
    };

    const handlePointerUp = () => {
      pressed = false;
    };

    const handleHide = () => {
      if (!visible && !pressed) return;
      visible = false;
      pressed = false;
      applyVisualState();
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Frame-rate independent exponential smoothing for buttery glide at any refresh rate
      const posEase = 1 - Math.exp(-11.5 * dt);
      const scaleEase = 1 - Math.exp(-16 * dt);

      ringX += (targetX - ringX) * posEase;
      ringY += (targetY - ringY) * posEase;

      const desiredRingScale = pressed ? 0.82 : hovering ? 1.38 : 1;
      const desiredDotScale = pressed ? 0.78 : hovering ? 1.15 : 1;

      ringScale += (desiredRingScale - ringScale) * scaleEase;
      dotScale += (desiredDotScale - dotScale) * scaleEase;

      ringEl.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${ringScale})`;
      dotEl.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) scale(${dotScale})`;

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    window.addEventListener('touchstart', handleTouchStart, { passive: true, capture: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true, capture: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true, capture: true });
    window.addEventListener('dragover', handleMouseMove, { passive: true, capture: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true, capture: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true, capture: true });
    window.addEventListener('scroll', handleScroll, { passive: true, capture: true });
    window.addEventListener('blur', handleHide);
    document.documentElement.addEventListener('mouseleave', handleHide);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('touchstart', handleTouchStart, { capture: true });
      window.removeEventListener('pointermove', handlePointerMove, { capture: true });
      window.removeEventListener('mousemove', handleMouseMove, { capture: true });
      window.removeEventListener('dragover', handleMouseMove, { capture: true });
      window.removeEventListener('pointerdown', handlePointerDown, { capture: true });
      window.removeEventListener('pointerup', handlePointerUp, { capture: true });
      window.removeEventListener('scroll', handleScroll, { capture: true });
      window.removeEventListener('blur', handleHide);
      document.documentElement.removeEventListener('mouseleave', handleHide);
    };
  }, [enabled]);

  if (!enabled || typeof document === 'undefined') return null;

  return createPortal(
    <>
      {/* Smooth Gliding Outer Circle */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          marginLeft: '-20px',
          marginTop: '-20px',
          transform: 'translate3d(-100px, -100px, 0) scale(1)',
          willChange: 'transform, opacity',
        }}
        className="no-print pointer-events-none fixed top-0 left-0 z-[2147483646] w-10 h-10 rounded-full border-[1.5px] border-[#18181B]/65 bg-white/10 shadow-[0_4px_14px_rgba(24,24,27,0.12),0_0_0_1px_rgba(255,255,255,0.28)] transition-[opacity,border-color,background-color] duration-150"
      />

      {/* Crisp Center Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          marginLeft: '-4.5px',
          marginTop: '-4.5px',
          transform: 'translate3d(-100px, -100px, 0) scale(1)',
          willChange: 'transform, opacity',
        }}
        className="no-print pointer-events-none fixed top-0 left-0 z-[2147483647] w-[9px] h-[9px] rounded-full bg-[#18181B] shadow-[0_1px_4px_rgba(0,0,0,0.22),0_0_0_1px_rgba(255,255,255,0.35)] transition-[opacity,background-color] duration-150"
      />
    </>,
    document.body
  );
}
