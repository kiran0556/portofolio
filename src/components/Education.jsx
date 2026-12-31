import { motion } from 'framer-motion';
import { Award, GraduationCap, MapPin, School } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { EASE_EDITORIAL, SectionHeader } from './MotionPrimitives';

const STAGE_STYLES = [
  {
    tag: 'B.Tech',
    accent: '#F26B38',
    bg: '#FDF2EC',
    border: '#F5CEBC',
    icon: GraduationCap,
  },
  {
    tag: 'Intermediate',
    accent: '#167D83',
    bg: '#EBF6F6',
    border: '#BCE0E0',
    icon: Award,
  },
  {
    tag: 'School',
    accent: '#5B50D6',
    bg: '#F2F1FD',
    border: '#CBC7F7',
    icon: School,
  },
];

// Smooth horizontal wave flowing left -> right under B.Tech, over Intermediate, under School
const H_WAVE_PATH =
  'M 10 38 C 140 120, 220 120, 350 62 C 480 4, 560 4, 690 62 C 820 120, 900 120, 1030 38';

function EducationCard({ item, style, index }) {
  const Icon = style.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: index === 1 ? 18 : -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, delay: index * 0.08, ease: EASE_EDITORIAL }}
      whileHover={{ y: -5, scale: 1.015 }}
      style={{
        backgroundColor: style.bg,
        borderColor: style.border,
      }}
      className="group relative h-full rounded-2xl border-2 p-5 overflow-hidden shadow-[0_12px_28px_-18px_rgba(23,40,63,0.2)] hover:shadow-[0_20px_38px_-18px_rgba(23,40,63,0.3)] transition-shadow"
    >
      {/* Top accent bar */}
      <span
        aria-hidden="true"
        style={{ backgroundColor: style.accent }}
        className="absolute top-0 left-0 right-0 h-[4px]"
      />

      {/* Soft decorative corner orb */}
      <span
        aria-hidden="true"
        style={{ backgroundColor: style.accent }}
        className="pointer-events-none absolute -bottom-8 -right-8 w-24 h-24 rounded-full opacity-[0.09] group-hover:opacity-[0.18] group-hover:scale-125 transition-all duration-500"
      />

      <div className="relative z-10 flex items-start justify-between gap-2.5 mb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            style={{
              backgroundColor: `${style.accent}1F`,
              color: style.accent,
              borderColor: `${style.accent}44`,
            }}
            className="w-9 h-9 rounded-xl border flex items-center justify-center shrink-0"
          >
            <Icon className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span
              style={{ color: style.accent }}
              className="font-mono text-[10px] uppercase tracking-[0.15em] font-semibold block"
            >
              {style.tag}
            </span>
            <span className="font-mono text-[10.5px] text-slatebrand">{item.duration}</span>
          </div>
        </div>

        <span
          style={{ backgroundColor: style.accent }}
          className="px-2 py-0.5 rounded-full text-white font-mono text-[11px] font-semibold shrink-0 shadow-sm"
        >
          {item.score}
        </span>
      </div>

      <h3 className="relative z-10 font-display text-base sm:text-[17px] font-semibold text-navy leading-snug">
        {item.institution}
      </h3>
      <p className="relative z-10 mt-1 text-[13px] text-navy/80 font-medium">
        {item.degree}
      </p>

      <div className="relative z-10 mt-3 pt-2.5 border-t border-navy/10 inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-slatebrand">
        <MapPin className="w-3 h-3" style={{ color: style.accent }} />
        <span>{item.location}</span>
      </div>
    </motion.article>
  );
}

export default function Education() {
  const btech = EDUCATION[0];
  const inter = EDUCATION[1];
  const school = EDUCATION[2];

  return (
    <section id="education" className="w-full py-10 sm:py-12 bg-transparent overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-8">
          <SectionHeader
            number="06"
            eyebrow="Education"
            title="Academic"
            accent="journey."
          />
        </div>

        {/* Desktop Horizontal Wave Roadmap: B.Tech (top-left) — Intermediate (bottom-center) — School (top-right) */}
        <div className="hidden md:grid grid-cols-3 grid-rows-[auto_74px_auto] items-center gap-x-6 relative">
          {/* Top-Left: B.Tech */}
          <div className="col-start-1 row-start-1 self-end">
            {btech && <EducationCard item={btech} style={STAGE_STYLES[0]} index={0} />}
          </div>

          {/* Top-Right: School */}
          <div className="col-start-3 row-start-1 self-end">
            {school && <EducationCard item={school} style={STAGE_STYLES[2]} index={2} />}
          </div>

          {/* Middle Row: Smoothly Moving Horizontal Wave SVG + 3 Pulsing Nodes */}
          <div className="col-span-3 row-start-2 relative w-full h-[74px] flex items-center">
            <svg
              aria-hidden="true"
              viewBox="0 0 1040 124"
              fill="none"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
            >
              <defs>
                <linearGradient id="edu-h-wave-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#F26B38" />
                  <stop offset="50%" stopColor="#167D83" />
                  <stop offset="100%" stopColor="#5B50D6" />
                </linearGradient>
              </defs>

              {/* Soft base wave */}
              <path
                d={H_WAVE_PATH}
                stroke="#17283F"
                strokeOpacity="0.14"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* Continuously smoothly flowing dashed gradient wave */}
              <motion.path
                d={H_WAVE_PATH}
                stroke="url(#edu-h-wave-grad)"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeDasharray="18 14"
                animate={{ strokeDashoffset: [0, -64] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              />
            </svg>

            {/* 3 Pulsing Milestone Dots aligned with the 3 columns */}
            {[
              { left: '16.6%', top: '76%', color: STAGE_STYLES[0].accent, delay: 0 },
              { left: '50%', top: '20%', color: STAGE_STYLES[1].accent, delay: 0.4 },
              { left: '83.3%', top: '76%', color: STAGE_STYLES[2].accent, delay: 0.8 },
            ].map((node, i) => (
              <span
                key={i}
                aria-hidden="true"
                style={{ left: node.left, top: node.top }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
              >
                <motion.span
                  animate={{ scale: [1, 1.85, 1], opacity: [0.45, 0, 0.45] }}
                  transition={{
                    duration: 2.4,
                    delay: node.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{ backgroundColor: node.color }}
                  className="absolute w-7 h-7 rounded-full"
                />
                <span
                  style={{ backgroundColor: node.color }}
                  className="relative w-4 h-4 rounded-full border-[3px] border-cream shadow-md"
                />
              </span>
            ))}
          </div>

          {/* Bottom-Center: Intermediate */}
          <div className="col-start-2 row-start-3 self-start">
            {inter && <EducationCard item={inter} style={STAGE_STYLES[1]} index={1} />}
          </div>
        </div>

        {/* Mobile Fallback: Clean Vertical Timeline */}
        <div className="md:hidden relative space-y-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[13px] top-3 bottom-3 w-[3px] rounded-full overflow-hidden bg-navy/12"
          >
            <motion.div
              animate={{ y: ['-100%', '200%'] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
              className="w-full h-1/2 bg-gradient-to-b from-transparent via-orangebrand to-transparent"
            />
          </div>

          {EDUCATION.map((item, idx) => (
            <div key={item.institution} className="relative pl-9">
              <span
                aria-hidden="true"
                style={{ backgroundColor: STAGE_STYLES[idx].accent }}
                className="absolute left-[7px] top-6 w-3.5 h-3.5 rounded-full border-2 border-cream shadow-sm z-10"
              />
              <EducationCard item={item} style={STAGE_STYLES[idx]} index={idx} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
