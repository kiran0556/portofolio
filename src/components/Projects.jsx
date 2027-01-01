import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../data/portfolioData';
import { EASE_EDITORIAL, SectionHeader } from './MotionPrimitives';
import ProjectCard from './projects/ProjectCard';
import ProjectDetails from './projects/ProjectDetails';
import DevBackgroundEffects from './projects/DevBackgroundEffects';

export default function Projects({ onPreviewProject }) {
  const [selectedId, setSelectedId] = useState(null);
  const detailsRef = useRef(null);

  const selectedProject = PROJECTS.find((p) => p.id === selectedId) || null;

  // Smoothly scroll to the details section whenever a card is selected
  useEffect(() => {
    if (!selectedId) return;
    const timer = window.setTimeout(() => {
      detailsRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 90);
    return () => window.clearTimeout(timer);
  }, [selectedId]);

  const handleSelectProject = (projectId) => {
    setSelectedId(projectId);
  };

  return (
    <section
      id="projects"
      className="relative flex-1 w-full pt-4 sm:pt-5 pb-10 bg-cream/60 overflow-hidden"
    >
      <DevBackgroundEffects />
      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-4">
          <SectionHeader
            number="03"
            eyebrow="Projects"
            title="Selected"
            accent="work."
          />
        </div>

        {/* Compact, colorful, equal-height 2x2 project cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.24,
                delay: idx * 0.04,
                ease: EASE_EDITORIAL,
              }}
              className="h-full"
            >
              <ProjectCard
                project={project}
                isSelected={selectedId === project.id}
                onSelect={handleSelectProject}
                onPreview={onPreviewProject}
              />
            </motion.div>
          ))}
        </div>

        {/* Dedicated Project Details Section below all cards */}
        <div ref={detailsRef} className="mt-6 scroll-mt-4">
          <AnimatePresence mode="wait">
            {selectedProject && (
              <motion.div
                key={selectedProject.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
              >
                <ProjectDetails
                  project={selectedProject}
                  onPreview={onPreviewProject}
                  onClose={() => setSelectedId(null)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
