import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid } from 'lucide-react';
import { SKILL_FILTER_CATEGORIES, TECHNOLOGIES } from '../data/technologiesData';
import CategoryFilters from './skills/CategoryFilters';
import TechnologyCarousel from './skills/TechnologyCarousel';
import AllTechnologiesGrid from './skills/AllTechnologiesGrid';
import CoreCSView from './skills/CoreCSView';
import { EASE_EDITORIAL, SectionHeader } from './MotionPrimitives';

const OVERVIEW_DURATION_MS = 5000;

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [allPhase, setAllPhase] = useState('grid'); // 'grid' | 'carousel'
  const [allVisitKey, setAllVisitKey] = useState(0);

  const allUniqueTechnologies = useMemo(
    () => TECHNOLOGIES.filter((t) => !t.hideInAll),
    []
  );

  const counts = useMemo(() => {
    const map = { all: allUniqueTechnologies.length, core: 2 };
    for (const cat of SKILL_FILTER_CATEGORIES) {
      if (cat.id === 'all' || cat.id === 'core') continue;
      map[cat.id] = TECHNOLOGIES.filter((t) => t.category === cat.id).length;
    }
    return map;
  }, [allUniqueTechnologies]);

  const filteredTechnologies = useMemo(() => {
    if (activeCategory === 'all') return allUniqueTechnologies;
    return TECHNOLOGIES.filter((t) => t.category === activeCategory);
  }, [activeCategory, allUniqueTechnologies]);

  // Show ONLY the grouped skills for 5s, then smoothly transition to the animated carousel
  useEffect(() => {
    if (activeCategory !== 'all' || allPhase !== 'grid') return;

    const timer = window.setTimeout(() => {
      setAllPhase('carousel');
    }, OVERVIEW_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [activeCategory, allPhase, allVisitKey]);

  const handleSelectCategory = (catId) => {
    setActiveCategory(catId);
    if (catId === 'all') {
      setAllPhase('grid');
      setAllVisitKey((k) => k + 1);
    }
  };

  const isAllMode = activeCategory === 'all';
  const isAllFullscreenGrid = isAllMode && allPhase === 'grid';
  const isFrontendMode = activeCategory === 'frontend';
  const isDataScienceMode = activeCategory === 'aiml';
  const isCoreMode = activeCategory === 'core';

  const viewKey = isAllMode ? `all-${allPhase}-${allVisitKey}` : activeCategory;
  // Smooth longer transition when leaving the 5s All Grid; snappy quick switch for all tabs!
  const switchDuration = isAllMode ? 0.45 : 0.16;

  return (
    <section
      id="skills"
      className={`flex-1 w-full bg-cream flex flex-col justify-center overflow-x-hidden transition-[padding] duration-500 ease-out ${
        isAllFullscreenGrid ? 'py-4 sm:py-5' : 'py-8 sm:py-10'
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
        {/* Smoothly animate header & category controls in/out instead of abrupt cut */}
        <AnimatePresence initial={false}>
          {!isAllFullscreenGrid && (
            <motion.div
              key="skills-chrome"
              initial={{ opacity: 0, height: 0, y: -14 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -14 }}
              transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
                <SectionHeader
                  number="02"
                  eyebrow="Skills"
                  title="Technologies &"
                  accent="tools."
                />

                {isAllMode && allPhase === 'carousel' && (
                  <button
                    type="button"
                    onClick={() => {
                      setAllPhase('grid');
                      setAllVisitKey((k) => k + 1);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-softwhite border border-navy/15 font-mono text-[10.5px] uppercase tracking-wider text-navy hover:border-orangebrand hover:text-orangebrand transition-colors"
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>Show All Grid</span>
                  </button>
                )}
              </div>

              <div className="mb-5">
                <CategoryFilters
                  categories={SKILL_FILTER_CATEGORIES}
                  activeCategory={activeCategory}
                  onSelect={handleSelectCategory}
                  counts={counts}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Smooth crossfade for All 5s grid→carousel; snappy quick fade for category tabs */}
        <AnimatePresence mode="wait">
          <motion.div
            key={viewKey}
            initial={{ opacity: 0, y: isAllMode ? 14 : 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: isAllMode ? -10 : -4 }}
            transition={{ duration: switchDuration, ease: EASE_EDITORIAL }}
          >
            {isCoreMode ? (
              <CoreCSView />
            ) : isAllFullscreenGrid ? (
              <AllTechnologiesGrid
                items={filteredTechnologies}
                durationSec={OVERVIEW_DURATION_MS / 1000}
                onStartCarousel={() => setAllPhase('carousel')}
              />
            ) : (
              <TechnologyCarousel
                items={filteredTechnologies}
                autoPlay={isAllMode || isFrontendMode || isDataScienceMode}
                snake={isAllMode}
                resetKey={activeCategory}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
