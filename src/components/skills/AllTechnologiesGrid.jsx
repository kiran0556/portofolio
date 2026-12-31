import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SKILL_FILTER_CATEGORIES } from '../../data/technologiesData';
import { EASE_EDITORIAL } from '../MotionPrimitives';

function MiniTechTile({ tech, index }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(tech.logoUrl) && !imgFailed;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.28,
        delay: Math.min(index * 0.012, 0.36),
        ease: EASE_EDITORIAL,
      }}
      whileHover={{ y: -2 }}
      style={{
        backgroundColor: tech.backgroundColor,
        borderColor: tech.borderColor,
      }}
      className="group relative border px-2.5 py-1.5 flex items-center gap-2 select-none rounded-lg shadow-[0_2px_8px_-6px_rgba(23,40,63,0.18)] hover:shadow-[0_8px_16px_-10px_rgba(23,40,63,0.28)] transition-shadow overflow-hidden"
    >
      <span
        aria-hidden="true"
        style={{ backgroundColor: tech.brandColor }}
        className="absolute left-0 top-0 bottom-0 w-[3px]"
      />

      <div
        style={{ borderColor: tech.borderColor }}
        className="w-6 h-6 bg-softwhite border rounded flex items-center justify-center shrink-0"
      >
        {showImage ? (
          <img
            src={tech.logoUrl}
            alt={`${tech.name} logo`}
            loading="lazy"
            draggable="false"
            onError={() => setImgFailed(true)}
            className="w-3.5 h-3.5 object-contain pointer-events-none"
          />
        ) : (
          <span
            style={{ color: tech.brandColor }}
            className="font-display font-bold text-[9px] leading-none"
          >
            {tech.fallbackCode}
          </span>
        )}
      </div>

      <span className="font-display text-[11.5px] font-semibold text-navy leading-tight truncate">
        {tech.name}
      </span>
    </motion.div>
  );
}

export default function AllTechnologiesGrid({ items, durationSec = 5, onStartCarousel }) {
  const groups = useMemo(() => {
    return SKILL_FILTER_CATEGORIES.filter((cat) => cat.id !== 'all' && cat.id !== 'core')
      .map((cat) => ({
        id: cat.id,
        label: cat.label,
        items: items.filter((tech) => tech.category === cat.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [items]);

  let runningIndex = 0;

  return (
    <div className="w-full h-full flex flex-col justify-center">
      {/* Compact top control line with 7s progress bar */}
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slatebrand font-semibold">
            All {items.length} Skills · Grouped by Category
          </span>
          <div className="w-24 sm:w-32 h-[3px] bg-navy/10 overflow-hidden rounded-full">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: durationSec, ease: 'linear' }}
              style={{ transformOrigin: 'left' }}
              className="h-full bg-orangebrand"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onStartCarousel}
          className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-navy hover:text-orangebrand font-semibold transition-colors"
        >
          <span>Animate Now</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Category-separated compact grid fitting cleanly inside one screen */}
      <div className="space-y-2.5">
        {groups.map((group) => (
          <div
            key={group.id}
            className="grid grid-cols-1 md:grid-cols-[170px_1fr] gap-2 md:gap-4 items-center border-t border-navy/8 pt-2 first:border-t-0 first:pt-0"
          >
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-orangebrand shrink-0" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-navy font-semibold truncate">
                {group.label}
              </span>
              <span className="font-mono text-[9.5px] text-slatebrand">
                {group.items.length}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2">
              {group.items.map((tech) => {
                const idx = runningIndex++;
                return <MiniTechTile key={tech.id} tech={tech} index={idx} />;
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
