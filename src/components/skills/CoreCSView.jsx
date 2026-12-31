import { motion } from 'framer-motion';
import {
  Binary,
  GitBranch,
  Layers,
  Lock,
  Shapes,
  Sparkles,
} from 'lucide-react';
import { EASE_EDITORIAL } from '../MotionPrimitives';

const DSA_TOPICS = [
  'Arrays & Strings',
  'Linked Lists',
  'Stacks & Queues',
  'Trees & BST',
  'Graphs',
  'Recursion',
  'Dynamic Programming',
  'Searching & Sorting',
];

const OOP_PILLARS = [
  {
    id: 'encapsulation',
    number: '01',
    title: 'Encapsulation',
    tagline: 'Protect & bundle state',
    description:
      'Keeps data and the methods acting on it inside one unit while restricting direct access.',
    icon: Lock,
    accent: '#0284C7',
    bg: '#EDF6FC',
    border: '#BCDDF4',
  },
  {
    id: 'abstraction',
    number: '02',
    title: 'Abstraction',
    tagline: 'Expose only what matters',
    description:
      'Hides internal implementation details behind clean, simple interfaces.',
    icon: Layers,
    accent: '#F26B38',
    bg: '#FDF1EC',
    border: '#F6CFC0',
  },
  {
    id: 'inheritance',
    number: '03',
    title: 'Inheritance',
    tagline: 'Reuse & extend behavior',
    description:
      'Allows classes to share common traits and build specialized logic without duplication.',
    icon: GitBranch,
    accent: '#15803D',
    bg: '#EDF8F1',
    border: '#BEE4CB',
  },
  {
    id: 'polymorphism',
    number: '04',
    title: 'Polymorphism',
    tagline: 'One interface, many forms',
    description:
      'Lets different objects respond uniquely to the same method or contract.',
    icon: Shapes,
    accent: '#7952B3',
    bg: '#F3EEFA',
    border: '#DACBEF',
  },
];

const BARS = [28, 44, 62, 40, 78, 56, 92];

export default function CoreCSView() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      {/* Left: Data Structures & Algorithms */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
        className="lg:col-span-5 relative bg-navy text-cream p-6 sm:p-7 overflow-hidden flex flex-col justify-between shadow-editorial"
      >
        <span
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[3px] bg-orangebrand"
        />

        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-orangebrand font-semibold">
              <Binary className="w-3.5 h-3.5" />
              Core CS
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-orangebrand/15 border border-orangebrand/35 font-mono text-[10px] text-orangebrand font-semibold">
              <Sparkles className="w-3 h-3" />
              300+ LeetCode
            </span>
          </div>

          <h3 className="mt-4 font-display text-2xl sm:text-[1.7rem] font-semibold leading-tight text-cream">
            Data Structures &amp; Algorithms
          </h3>
          <p className="mt-2 text-sm text-cream/72 leading-relaxed">
            Consistent problem-solving across patterns, time/space optimization, and clean algorithmic thinking.
          </p>

          {/* Animated topic chips */}
          <div className="mt-5 flex flex-wrap gap-2">
            {DSA_TOPICS.map((topic, idx) => (
              <motion.span
                key={topic}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.05 * idx, duration: 0.28, ease: EASE_EDITORIAL }}
                whileHover={{ y: -2, borderColor: '#F26B38' }}
                className="px-2.5 py-1.5 text-[11.5px] font-medium bg-navy-soft border border-cream/15 text-cream/90 transition-colors cursor-default"
              >
                {topic}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Subtle animated complexity visual bars */}
        <div className="mt-6 pt-5 border-t border-cream/12 flex items-end justify-between gap-3">
          <div className="flex items-end gap-1.5 h-12 flex-1">
            {BARS.map((h, idx) => (
              <motion.span
                key={idx}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{
                  delay: 0.12 + idx * 0.06,
                  duration: 0.5,
                  ease: EASE_EDITORIAL,
                }}
                style={{ height: `${h}%`, transformOrigin: 'bottom' }}
                className={`flex-1 ${
                  idx === BARS.length - 1 ? 'bg-orangebrand' : 'bg-cream/25'
                }`}
              />
            ))}
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-cream/55 shrink-0">
            Problem Solving
          </span>
        </div>
      </motion.div>

      {/* Right: 4 Pillars of OOP */}
      <div className="lg:col-span-7 flex flex-col">
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-orangebrand font-semibold">
            Core CS — Object-Oriented Programming
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-slatebrand">
            The 4 Pillars
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
          {OOP_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.07 * idx,
                  duration: 0.38,
                  ease: EASE_EDITORIAL,
                }}
                whileHover={{ y: -5, scale: 1.015 }}
                style={{
                  backgroundColor: pillar.bg,
                  borderColor: pillar.border,
                }}
                className="group relative border p-5 flex flex-col justify-between overflow-hidden shadow-[0_8px_24px_-18px_rgba(23,40,63,0.18)] hover:shadow-[0_18px_36px_-18px_rgba(23,40,63,0.26)] transition-shadow"
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: pillar.accent }}
                  className="absolute top-0 left-0 right-0 h-[3px] origin-left scale-x-50 group-hover:scale-x-100 transition-transform duration-300"
                />

                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div
                      style={{ borderColor: pillar.border, color: pillar.accent }}
                      className="w-10 h-10 bg-softwhite border flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h4 className="font-display text-lg font-semibold text-navy leading-snug">
                    {pillar.title}
                  </h4>
                  <div
                    style={{ color: pillar.accent }}
                    className="font-mono text-[10px] uppercase tracking-[0.14em] font-semibold mt-0.5"
                  >
                    {pillar.tagline}
                  </div>
                </div>

                <p className="mt-3 text-[13px] text-navy/80 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
