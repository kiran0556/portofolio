import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import TechnologyCard from './TechnologyCard';
import { EASE_EDITORIAL } from '../MotionPrimitives';

const SPEED_PX_PER_SEC = 52;
const MANUAL_STEP_PX = 240;

export default function TechnologyCarousel({
  items,
  autoPlay = false,
  snake = false,
  resetKey = 'all',
}) {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const halfWidthRef = useRef(0);
  const offsetRef = useRef(0);
  const phaseRef = useRef(0);
  const lastTimeRef = useRef(null);
  const resumeTimerRef = useRef(null);

  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const isHoveredRef = useRef(false);

  const [isPaused, setIsPaused] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      halfWidthRef.current = autoPlay ? trackRef.current.scrollWidth / 2 : 0;
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, [items, autoPlay, resetKey]);

  useEffect(() => {
    offsetRef.current = 0;
    phaseRef.current = 0;
    if (trackRef.current) {
      trackRef.current.style.transform = 'translate3d(0px, 0px, 0px)';
    }
    if (viewportRef.current) {
      viewportRef.current.scrollLeft = 0;
    }
  }, [resetKey, autoPlay]);

  const applyFrame = () => {
    if (!trackRef.current || !autoPlay) return;
    const half = halfWidthRef.current;
    if (half > 0) {
      if (offsetRef.current >= half) offsetRef.current -= half;
      if (offsetRef.current < 0) offsetRef.current += half;
    }
    // Single GPU-composited horizontal translate with rounded pixel for razor-sharp rendering
    const x = Math.round(-offsetRef.current);
    trackRef.current.style.transform = `translate3d(${x}px, 0px, 0px)`;

    // Slight, smooth snake wave (integer Y only, zero rotation = zero blur!)
    const t = phaseRef.current;
    for (let i = 0; i < cardRefs.current.length; i++) {
      const el = cardRefs.current[i];
      if (!el) continue;
      if (snake) {
        const y = Math.round(Math.sin(t + i * 0.55) * 7);
        el.style.transform = `translate3d(0px, ${y}px, 0px)`;
      } else {
        el.style.transform = 'translate3d(0px, 0px, 0px)';
      }
    }
  };

  useEffect(() => {
    if (!autoPlay) return;
    lastTimeRef.current = null;
    let rafId;

    const tick = (now) => {
      if (lastTimeRef.current === null) lastTimeRef.current = now;
      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.04);
      lastTimeRef.current = now;

      if (!isPaused && !isHoveredRef.current && !isDraggingRef.current) {
        offsetRef.current += SPEED_PX_PER_SEC * dt;
        phaseRef.current += dt * 1.9;
        applyFrame();
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoPlay, isPaused]);

  useEffect(() => {
    return () => window.clearTimeout(resumeTimerRef.current);
  }, []);

  const pauseBriefly = () => {
    isHoveredRef.current = true;
    window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      if (!isDraggingRef.current) isHoveredRef.current = false;
    }, 900);
  };

  const onPointerDown = (e) => {
    if (!autoPlay) return;
    isDraggingRef.current = true;
    setIsDragging(true);
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!autoPlay || !isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    offsetRef.current = dragStartOffsetRef.current - dx;
    applyFrame();
  };

  const onPointerUp = () => {
    if (!autoPlay) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    pauseBriefly();
  };

  const onWheel = (e) => {
    if (!autoPlay) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : 0;
    if (delta === 0) return;
    e.preventDefault();
    offsetRef.current += delta;
    applyFrame();
    pauseBriefly();
  };

  const nudge = (direction) => {
    if (autoPlay) {
      offsetRef.current += direction * MANUAL_STEP_PX;
      applyFrame();
      pauseBriefly();
    } else if (viewportRef.current) {
      viewportRef.current.scrollBy({
        left: direction * MANUAL_STEP_PX,
        behavior: 'smooth',
      });
    }
  };

  const renderedItems = autoPlay ? [...items, ...items] : items;
  cardRefs.current = [];

  return (
    <div className="relative w-full">
      {/* Compact controls */}
      <div className="flex items-center justify-end gap-1.5 mb-3">
        {autoPlay && (
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
            title={isPaused ? 'Resume' : 'Pause'}
            className="inline-flex items-center justify-center w-8 h-8 bg-softwhite border border-navy/15 text-navy hover:border-orangebrand hover:text-orangebrand transition-colors"
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
        )}
        <button
          type="button"
          onClick={() => nudge(-1)}
          aria-label="Previous technologies"
          className="inline-flex items-center justify-center w-8 h-8 bg-softwhite border border-navy/15 text-navy hover:border-orangebrand hover:text-orangebrand transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => nudge(1)}
          aria-label="Next technologies"
          className="inline-flex items-center justify-center w-8 h-8 bg-softwhite border border-navy/15 text-navy hover:border-orangebrand hover:text-orangebrand transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Viewport */}
      <div className="relative w-full overflow-hidden">
        {autoPlay && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-14 bg-gradient-to-r from-cream to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-14 bg-gradient-to-l from-cream to-transparent z-10"
            />
          </>
        )}

        {autoPlay ? (
          <div
            ref={viewportRef}
            onMouseEnter={() => {
              isHoveredRef.current = true;
            }}
            onMouseLeave={() => {
              isHoveredRef.current = false;
              isDraggingRef.current = false;
              setIsDragging(false);
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onWheel={onWheel}
            style={{ touchAction: 'pan-y' }}
            className={`w-full overflow-hidden py-4 ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            <div
              ref={trackRef}
              className="flex items-stretch gap-4 sm:gap-5 w-max will-change-transform"
              style={{ backfaceVisibility: 'hidden', WebkitFontSmoothing: 'antialiased' }}
            >
              {renderedItems.map((tech, idx) => (
                <div
                  key={`${tech.id}-${idx}`}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="will-change-transform"
                >
                  <TechnologyCard tech={tech} index={idx} />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div
            ref={viewportRef}
            className="w-full overflow-x-auto py-4 scroll-smooth no-scrollbar"
          >
            <motion.div
              key={resetKey}
              ref={trackRef}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
              className="flex items-stretch gap-4 sm:gap-5 w-max"
            >
              {renderedItems.map((tech, idx) => (
                <motion.div
                  key={tech.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.2,
                    delay: Math.min(idx * 0.018, 0.12),
                    ease: EASE_EDITORIAL,
                  }}
                >
                  <TechnologyCard tech={tech} index={idx} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
