import { useState } from 'react';
import { RefreshCw, Sparkles } from 'lucide-react';

export default function ProfileFlipCard() {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleClick = () => {
    // Clean tap-to-flip on mobile/touch (desktop hover is handled smoothly by pure CSS)
    if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) {
      setIsFlipped((prev) => !prev);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsFlipped((prev) => !prev);
    }
  };

  return (
    <div className="w-full max-w-[300px] sm:max-w-[330px] mx-auto">
      <div
        role="button"
        tabIndex={0}
        aria-label={isFlipped ? 'Show profile summary' : 'Flip card to view photograph'}
        aria-pressed={isFlipped}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className="flip-perspective w-full h-[350px] sm:h-[380px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orangebrand focus-visible:ring-offset-4 focus-visible:ring-offset-cream rounded-2xl"
      >
        <div className={`flip-inner relative w-full h-full ${isFlipped ? 'is-flipped' : ''}`}>
          {/* FRONT FACE — Name, LinkedIn-style Headline, Personal Quote */}
          <div className="flip-face absolute inset-0 rounded-2xl bg-navy text-cream border border-cream/15 shadow-[0_24px_54px_-22px_rgba(23,40,63,0.46)] p-6 flex flex-col justify-between overflow-hidden">
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[4px] bg-orangebrand"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-14 -right-14 w-40 h-40 rounded-full bg-orangebrand/22 blur-3xl"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-14 w-40 h-40 rounded-full bg-cream/[0.06] blur-3xl"
            />

            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-orangebrand font-semibold">
                <Sparkles className="w-3 h-3" />
                Profile
              </span>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-cream/55">
                CSE · 2027
              </span>
            </div>

            <div className="relative z-10 my-auto py-3">
              <h2 className="font-display text-2xl sm:text-[1.85rem] font-semibold tracking-tight text-cream leading-tight">
                Kiran Kumar
              </h2>

              <span
                aria-hidden="true"
                className="block w-10 h-[3px] bg-orangebrand mt-2.5 mb-3 rounded-full"
              />

              <p className="text-[12.5px] sm:text-[13px] font-medium text-orangebrand-muted leading-relaxed">
                Full-Stack Developer | MERN Stack, Python, Data Science &amp; AI/ML | Building
                Real-World Applications
              </p>

              <blockquote className="mt-4 pl-3.5 border-l-2 border-orangebrand/85 font-editorial italic text-[13px] sm:text-[13.5px] text-cream/85 leading-relaxed">
                &ldquo;I believe in learning continuously, thinking creatively, and turning ideas
                into solutions that make a difference.&rdquo;
              </blockquote>
            </div>

            <div className="relative z-10 pt-3 border-t border-cream/12 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.15em] text-cream/60">
              <span className="hidden sm:inline">Hover to discover</span>
              <span className="sm:hidden">Tap to discover</span>
              <RefreshCw className="w-3 h-3 text-orangebrand" />
            </div>
          </div>

          {/* BACK FACE — Real Profile Photograph */}
          <div className="flip-face flip-back absolute inset-0 rounded-2xl bg-softwhite border-2 border-orangebrand/65 shadow-[0_24px_54px_-22px_rgba(23,40,63,0.46)] overflow-hidden flex flex-col">
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[4px] bg-orangebrand z-10"
            />

            <div className="relative flex-1 w-full bg-white overflow-hidden">
              <img
                src="./profile/kiran-kumar.jpg"
                alt="Profile photograph of Kiran Kumar"
                loading="eager"
                draggable="false"
                style={{ filter: 'contrast(1.04) saturate(1.03) brightness(1.01)' }}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="bg-navy text-cream px-4 py-2.5 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em] shrink-0">
              <span className="text-cream/90">Kiran Kumar</span>
              <span className="inline-flex items-center gap-1 text-orangebrand">
                <RefreshCw className="w-3 h-3" />
                <span className="hidden sm:inline">Flip back</span>
                <span className="sm:hidden">Tap back</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
