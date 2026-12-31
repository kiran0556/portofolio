import { motion } from 'framer-motion';
import { Check, Github, Layers, MonitorPlay, Sparkles, X } from 'lucide-react';
import { EASE_EDITORIAL } from '../MotionPrimitives';

export default function ProjectDetails({ project, onPreview, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
      style={{ borderColor: project.accentColor }}
      className="relative overflow-hidden rounded-2xl border-2 bg-softwhite shadow-[0_24px_56px_-26px_rgba(23,40,63,0.34)]"
    >
      {/* Dramatic Deep Navy Spotlight Header */}
      <div className="relative bg-navy text-cream p-6 sm:p-8 overflow-hidden">
        {/* Accent top rule */}
        <span
          aria-hidden="true"
          style={{ backgroundColor: project.accentColor }}
          className="absolute top-0 left-0 right-0 h-[4px]"
        />

        {/* Ambient accent glow orb inside header */}
        <span
          aria-hidden="true"
          style={{ backgroundColor: project.accentColor }}
          className="pointer-events-none absolute -top-20 -right-16 w-64 h-64 rounded-full opacity-[0.18] blur-3xl"
        />

        {/* Subtle dot matrix */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(rgba(248,245,238,0.22) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />

        <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4 max-w-3xl">
            <div
              style={{ borderColor: project.accentColor }}
              className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-xl border-2 bg-white p-1.5 flex items-center justify-center shrink-0 overflow-hidden shadow-lg"
            >
              <img
                src={project.logo}
                alt={`${project.title} logo`}
                className="w-full h-full object-contain"
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] mb-1.5">
                <span
                  style={{ backgroundColor: `${project.accentColor}26`, color: '#FFFEFA', borderColor: `${project.accentColor}70` }}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border font-semibold"
                >
                  <Sparkles className="w-3 h-3 text-orangebrand" />
                  {project.badge}
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl lg:text-[1.85rem] font-semibold text-cream leading-tight">
                {project.title}
              </h3>
              <p className="mt-1.5 text-sm text-cream/75 leading-relaxed">
                {project.shortDesc}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-cream/20 bg-cream/10 text-cream hover:bg-orangebrand hover:border-orangebrand transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Colored Body Area */}
      <div
        style={{ backgroundColor: `${project.surfaceBg}80` }}
        className="relative p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left: Overview, Problem, Features, Workflow */}
          <div className="lg:col-span-8 space-y-5">
            {/* Overview */}
            <div className="rounded-xl bg-softwhite border border-navy/10 p-5 shadow-sm">
              <div
                style={{ color: project.accentColor }}
                className="font-mono text-[10.5px] uppercase tracking-[0.18em] font-semibold mb-1.5"
              >
                Overview
              </div>
              <p className="text-[14.5px] text-navy/85 leading-relaxed">{project.overview}</p>
            </div>

            {/* Problem It Solves */}
            <div
              style={{
                borderLeftColor: project.accentColor,
                backgroundColor: `${project.accentColor}12`,
              }}
              className="rounded-r-xl border-l-4 p-4 sm:p-5"
            >
              <div
                style={{ color: project.accentColor }}
                className="font-mono text-[10.5px] uppercase tracking-[0.18em] font-semibold mb-1"
              >
                Problem It Solves
              </div>
              <p className="text-sm text-navy/85 leading-relaxed">{project.problem}</p>
            </div>

            {/* Key Features */}
            <div className="rounded-xl bg-softwhite border border-navy/10 p-5 shadow-sm">
              <div
                style={{ color: project.accentColor }}
                className="font-mono text-[10.5px] uppercase tracking-[0.18em] font-semibold mb-3"
              >
                Key Features
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                {project.features.map((feat, i) => (
                  <motion.li
                    key={feat}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03, duration: 0.25 }}
                    className="flex items-start gap-2 text-sm text-navy/85"
                  >
                    <span
                      style={{ backgroundColor: `${project.accentColor}1F`, color: project.accentColor }}
                      className="w-4 h-4 rounded flex items-center justify-center shrink-0 mt-0.5"
                    >
                      <Check className="w-3 h-3" />
                    </span>
                    <span>{feat}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Workflow */}
            {project.workflowSteps && project.workflowSteps.length > 0 && (
              <div>
                <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-navy font-semibold mb-3">
                  <Layers className="w-3.5 h-3.5" style={{ color: project.accentColor }} />
                  <span>Workflow</span>
                </div>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.workflowSteps.map((step, i) => (
                    <motion.li
                      key={step}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.035, duration: 0.25 }}
                      style={{ borderColor: project.borderTint }}
                      className="flex items-start gap-3 rounded-lg bg-softwhite border p-3 text-[13px] text-navy/85 shadow-sm"
                    >
                      <span
                        style={{ backgroundColor: project.accentColor }}
                        className="w-5 h-5 rounded font-mono text-[10px] font-bold text-white flex items-center justify-center shrink-0 mt-0.5"
                      >
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </motion.li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          {/* Right: Categorized Technologies & Actions */}
          <div className="lg:col-span-4 space-y-5">
            <div
              style={{ borderColor: project.borderTint }}
              className="rounded-xl bg-softwhite border p-5 shadow-sm"
            >
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-navy font-semibold mb-3.5">
                Technologies Used
              </div>
              <div className="space-y-3.5">
                {project.techGroups.map((group) => (
                  <div key={group.label}>
                    <div
                      style={{ color: project.accentColor }}
                      className="font-mono text-[10px] uppercase tracking-wider font-semibold mb-1.5"
                    >
                      {group.label}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          style={{
                            backgroundColor: project.surfaceBg,
                            borderColor: project.borderTint,
                          }}
                          className="px-2.5 py-1 rounded-md text-[11.5px] font-medium text-navy border"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onPreview(project)}
                style={{ backgroundColor: project.accentColor }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-white text-xs font-semibold hover:brightness-95 transition-all flex-1 shadow-sm"
              >
                <MonitorPlay className="w-3.5 h-3.5" />
                <span>Explore Live Demo</span>
              </button>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-navy/20 bg-softwhite text-navy text-xs font-semibold hover:bg-navy hover:text-cream transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
