import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Compass,
  Cpu,
  GraduationCap,
  Layers,
  Mail,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { EASE_EDITORIAL } from './MotionPrimitives';

const JOURNEY_MILESTONES = [
  {
    index: '01',
    title: 'Computer Science & Engineering',
    description:
      'Studying at SVR Engineering College, final-year B.Tech CSE, 2027 graduation cohort.',
    accent: '#F26B38',
    icon: GraduationCap,
  },
  {
    index: '02',
    title: 'Full-Stack Development',
    description:
      'Building practical web applications using the MERN stack and JavaScript technologies.',
    accent: '#167D83',
    icon: Layers,
  },
  {
    index: '03',
    title: 'Python & Data Science',
    description:
      'Exploring data analysis, machine learning, and Python-based applications.',
    accent: '#5B50D6',
    icon: Cpu,
  },
  {
    index: '04',
    title: 'Projects & Practical Experience',
    description:
      'Working on real-world academic and personal software projects.',
    accent: '#F26B38',
    icon: Compass,
  },
  {
    index: '05',
    title: 'Technical Mentoring',
    description:
      'Supporting and mentoring 15+ students in Python, Web Development, and DSA.',
    accent: '#17283F',
    icon: Users,
  },
];

const HIGHLIGHTS = [
  { value: '2027', label: 'B.Tech CSE Graduation Cohort', accent: '#F26B38', bg: '#FDF2EC', border: '#F5CEBC' },
  { value: '15+', label: 'Students Mentored', accent: '#167D83', bg: '#EBF6F6', border: '#BCE0E0' },
  { value: '3', label: 'Featured Projects', accent: '#5B50D6', bg: '#F2F1FD', border: '#CBC7F7' },
];

export default function About({ onNavigate }) {
  return (
    <article
      id="about"
      className="flex-1 w-full bg-cream text-navy overflow-x-hidden"
    >
      {/* =====================================================================
          SECTION 1 — EDITORIAL HERO WITH CONTINUOUS AMBIENT MOTION
         ===================================================================== */}
      <section className="relative bg-softwhite border-b border-navy/12 overflow-hidden">
        {/* Drifting ambient color washes */}
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 38, 0], y: [0, -24, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-orangebrand/[0.11] blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -32, 0], y: [0, 26, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-24 right-[8%] w-80 h-80 rounded-full bg-[#167D83]/[0.1] blur-3xl"
        />

        {/* Animated subtle flowing curved SVG lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 420"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-75"
        >
          <motion.path
            d="M -40 310 C 260 170, 560 390, 900 180 C 1060 90, 1140 160, 1260 110"
            stroke="#F26B38"
            strokeOpacity="0.22"
            strokeWidth="2"
            strokeDasharray="10 12"
            animate={{ strokeDashoffset: [0, -88] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
          />
          <motion.path
            d="M -40 110 C 300 220, 620 40, 960 210 C 1100 275, 1180 220, 1260 250"
            stroke="#167D83"
            strokeOpacity="0.16"
            strokeWidth="1.6"
            strokeDasharray="8 14"
            animate={{ strokeDashoffset: [0, 88] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          />
        </svg>

        {/* Slowly rotating dashed orbit ring framing the right-side Philosophy card */}
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
          className="hidden lg:block pointer-events-none absolute top-1/2 -translate-y-1/2 right-[3%] w-[410px] h-[410px] rounded-full border border-dashed border-orangebrand/25"
        >
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-orangebrand shadow-[0_0_10px_rgba(242,107,56,0.75)]" />
          <span className="absolute bottom-6 left-10 w-2 h-2 rounded-full bg-[#167D83]" />
        </motion.div>

        {/* Gently floating code bracket motif */}
        <motion.div
          aria-hidden="true"
          animate={{ y: [-10, 10, -10], opacity: [0.045, 0.09, 0.045] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none hidden lg:block absolute -right-4 top-6 font-mono text-[13rem] font-bold leading-none text-navy select-none"
        >
          {'{ }'}
        </motion.div>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Headline & Intro */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
                className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-orangebrand-tint border border-orangebrand/30 font-mono text-[10.5px] uppercase tracking-[0.18em] text-orangebrand font-semibold mb-4"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orangebrand opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orangebrand" />
                </span>
                <span>ABOUT ME</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05, ease: EASE_EDITORIAL }}
                className="font-display text-3xl sm:text-5xl lg:text-[3.2rem] font-semibold leading-[1.08] tracking-[-0.025em] text-navy"
              >
                Engineering ideas into{' '}
                <span className="font-editorial italic font-medium text-orangebrand">
                  meaningful solutions.
                </span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.12, ease: EASE_EDITORIAL }}
                className="mt-6 space-y-4 text-[15px] sm:text-[15.5px] text-slatebrand leading-[1.72] max-w-2xl"
              >
                <p>
                  I&apos;m a final-year Computer Science and Engineering student at{' '}
                  <strong className="text-navy font-semibold">SVR Engineering College</strong>,
                  passionate about building practical software that solves real-world problems.
                </p>
                <p>
                  My development journey focuses on Full-Stack Development with the MERN stack and
                  Python, while expanding into Data Science, Artificial Intelligence, and Machine
                  Learning. I enjoy understanding how things work, solving technical challenges,
                  and turning ideas into applications that people can actually use.
                </p>
              </motion.div>
            </div>

            {/* Right Distinctive Animated Philosophy Quote */}
            <motion.aside
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.16, ease: EASE_EDITORIAL }}
              className="lg:col-span-5 lg:mt-8"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="relative rounded-2xl bg-cream border border-orangebrand/35 p-6 sm:p-8 shadow-[0_18px_40px_-24px_rgba(242,107,56,0.28)] overflow-hidden"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-orangebrand via-[#167D83] to-[#5B50D6]"
                />
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [0.18, 0.38, 0.18] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="font-editorial text-6xl leading-none text-orangebrand block -mb-5 -ml-1 select-none"
                >
                  &ldquo;
                </motion.span>
                <blockquote className="font-editorial italic text-lg sm:text-[1.26rem] text-navy leading-[1.48]">
                  Great engineering comes from continuous learning, clear thinking, and taking
                  ownership of every problem until it becomes a solution.
                </blockquote>
                <div className="mt-5 pt-4 border-t border-navy/10 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slatebrand">
                  <span className="w-5 h-[2px] bg-orangebrand" />
                  <span>Personal Philosophy</span>
                </div>
              </motion.div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 — ENGINEERING INTERESTS (4 Colorful Distinct Treatments)
         ===================================================================== */}
      <section className="relative bg-cream border-b border-navy/12">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <div className="mb-9">
            <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-slatebrand mb-3">
              <span className="w-6 h-[2px] bg-orangebrand" />
              <span>Engineering Interests</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-navy tracking-tight">
              What defines how I{' '}
              <span className="font-editorial italic font-medium text-orangebrand">
                build &amp; learn.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            {/* 01 — BUILD (Deep Navy Editorial Feature Block) */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="lg:col-span-7 relative rounded-2xl bg-navy text-cream p-7 sm:p-9 overflow-hidden flex flex-col justify-between shadow-editorial"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-0 w-[4px] bg-orangebrand"
              />
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 1.12, 1], opacity: [0.14, 0.24, 0.14] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -top-20 -right-16 w-56 h-56 rounded-full bg-orangebrand blur-3xl"
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-orangebrand font-semibold">
                    BUILD
                  </span>
                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <Layers className="w-5 h-5 text-orangebrand-muted" />
                  </motion.div>
                </div>

                <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-cream leading-snug">
                  Full-Stack Applications &amp; Intelligent Solutions
                </h3>

                <div className="mt-4 space-y-3 text-[14.5px] sm:text-[15px] text-cream/80 leading-relaxed max-w-xl">
                  <p>
                    I build responsive web applications using React, Node.js, Express.js, and
                    MongoDB, along with Python-based solutions for data analysis and machine
                    learning.
                  </p>
                  <p>
                    From designing database schemas and developing REST APIs to building
                    user-friendly interfaces and exploring predictive models, I enjoy working
                    across different stages of software development.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* 02 — EXPLORE (Soft Teal Tinted Block) */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="lg:col-span-5 relative rounded-2xl border-2 border-[#BCE0E0] bg-[#EBF6F6] p-7 sm:p-8 flex flex-col justify-between overflow-hidden shadow-sm"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[4px] bg-[#167D83]"
              />
              <motion.span
                aria-hidden="true"
                animate={{ x: [0, 14, 0], y: [0, -10, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -bottom-10 -right-10 w-36 h-36 rounded-full bg-[#167D83]/15 blur-2xl"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[#167D83]/20">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#167D83] font-semibold">
                    EXPLORE
                  </span>
                  <motion.div
                    animate={{ rotate: [0, 8, -8, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <Cpu className="w-5 h-5 text-[#167D83]" />
                  </motion.div>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-semibold text-navy leading-snug">
                  Data, Artificial Intelligence &amp; Machine Learning
                </h3>

                <p className="mt-4 text-[14.5px] sm:text-[15px] text-navy/75 leading-relaxed">
                  I&apos;m interested in discovering meaningful insights from data and exploring
                  how machine learning can solve practical problems. I continuously strengthen my
                  understanding of data analysis, statistics, machine learning concepts, and
                  intelligent applications.
                </p>
              </div>
            </motion.div>

            {/* 03 — SHARE (Warm Orange Editorial Block) */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="lg:col-span-6 relative rounded-2xl border-l-4 border-l-orangebrand border border-orangebrand/30 bg-[#FDF2EC] p-7 sm:p-8 overflow-hidden shadow-sm"
            >
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full bg-orangebrand/15 blur-2xl"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-orangebrand font-semibold">
                    SHARE
                  </span>
                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <Users className="w-5 h-5 text-orangebrand" />
                  </motion.div>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-semibold text-navy leading-snug">
                  Technical Mentor, Collaborator &amp; Team Player
                </h3>

                <div className="mt-3.5 space-y-3 text-[14.5px] text-navy/80 leading-relaxed">
                  <p>
                    I believe learning becomes more valuable when it is shared. I&apos;ve mentored
                    15+ students through practical sessions and guidance in Python, Web Development,
                    and Data Structures &amp; Algorithms.
                  </p>
                  <p>
                    I enjoy collaborating with others, reviewing code, debugging challenges, and
                    helping people develop independent problem-solving skills.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* 04 — GROW (Soft Indigo Architectural Block) */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="lg:col-span-6 relative rounded-2xl border-2 border-dashed border-[#5B50D6]/40 bg-[#F2F1FD] p-7 sm:p-8 flex flex-col justify-between overflow-hidden shadow-sm"
            >
              <motion.span
                aria-hidden="true"
                animate={{ x: [0, -12, 0], y: [0, 12, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-[#5B50D6]/15 blur-2xl"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5B50D6] font-semibold">
                    GROW
                  </span>
                  <motion.div
                    animate={{ y: [2, -3, 2], x: [-1, 2, -1] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <TrendingUp className="w-5 h-5 text-[#5B50D6]" />
                  </motion.div>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-semibold text-navy leading-snug">
                  Becoming a Well-Rounded Software Engineer
                </h3>

                <div className="mt-3.5 space-y-3 text-[14.5px] text-navy/80 leading-relaxed">
                  <p>
                    My goal is to contribute to a collaborative engineering team where I can build
                    reliable software, develop meaningful full-stack features, and apply Data
                    Science and Machine Learning to practical problems.
                  </p>
                  <p>
                    I&apos;m continuously strengthening my foundations in programming, DSA,
                    software development, and emerging technologies.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3 — MY JOURNEY (Flowing Gradient Timeline + Pulsing Nodes)
         ===================================================================== */}
      <section className="relative bg-softwhite border-b border-navy/12">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <div className="mb-10">
            <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-slatebrand mb-3">
              <span className="w-6 h-[2px] bg-orangebrand" />
              <span>My Journey</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-navy tracking-tight">
              A story of continuous{' '}
              <span className="font-editorial italic font-medium text-orangebrand">
                learning &amp; building.
              </span>
            </h2>
          </div>

          <div className="relative">
            {/* Continuously flowing multicolor vertical line */}
            <div
              aria-hidden="true"
              className="absolute left-[15px] top-3 bottom-3 w-[3px] rounded-full bg-navy/10 overflow-hidden"
            >
              <motion.div
                animate={{ y: ['-100%', '220%'] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
                className="w-full h-1/2 bg-gradient-to-b from-transparent via-orangebrand to-[#167D83]"
              />
            </div>

            <div className="divide-y divide-navy/10">
              {JOURNEY_MILESTONES.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.36,
                      delay: idx * 0.06,
                      ease: EASE_EDITORIAL,
                    }}
                    className="relative pl-12 sm:pl-14 py-6 first:pt-2 last:pb-2 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline group"
                  >
                    {/* Continuously pulsing milestone node */}
                    <span
                      aria-hidden="true"
                      className="absolute left-[9px] top-7 flex items-center justify-center"
                    >
                      <motion.span
                        animate={{ scale: [1, 1.9, 1], opacity: [0.45, 0, 0.45] }}
                        transition={{
                          duration: 2.6,
                          delay: idx * 0.4,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        style={{ backgroundColor: step.accent }}
                        className="absolute w-5 h-5 rounded-full"
                      />
                      <span
                        style={{ backgroundColor: step.accent }}
                        className="relative w-3.5 h-3.5 rounded-full border-2 border-softwhite shadow-sm"
                      />
                    </span>

                    <div className="md:col-span-4 flex items-center gap-2.5">
                      <Icon className="w-4 h-4 shrink-0" style={{ color: step.accent }} />
                      <h3 className="font-display text-lg font-semibold text-navy leading-snug group-hover:text-orangebrand transition-colors">
                        {step.title}
                      </h3>
                    </div>

                    <p className="md:col-span-8 text-[14.5px] sm:text-[15px] text-slatebrand leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4 — PERSONAL HIGHLIGHTS (Colorful Animated Strip)
         ===================================================================== */}
      <section className="relative bg-cream border-b border-navy/12">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
          <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-slatebrand mb-6">
            Personal Highlights
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.label}
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 4.6,
                  delay: idx * 0.55,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                whileHover={{ y: -6, scale: 1.02 }}
                style={{ backgroundColor: item.bg, borderColor: item.border }}
                className="relative rounded-2xl border p-6 sm:p-7 overflow-hidden shadow-sm"
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: item.accent }}
                  className="absolute top-0 left-0 right-0 h-[4px]"
                />
                <div
                  style={{ color: item.accent }}
                  className="font-display text-4xl sm:text-5xl font-semibold leading-none tracking-tight"
                >
                  {item.value}
                </div>
                <div className="mt-2.5 text-sm font-medium text-navy/80">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5 — CLOSING STATEMENT WITH ANIMATED WAVE
         ===================================================================== */}
      <section className="relative bg-navy text-cream overflow-hidden">
        <motion.div
          animate={{ x: [0, 36, 0], y: [0, -22, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-orangebrand/[0.18] blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -28, 0], y: [0, 18, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#167D83]/[0.18] blur-3xl"
        />

        {/* Animated subtle curved wave line */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 180"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
        >
          <motion.path
            d="M -40 120 C 260 30, 520 170, 820 80 C 1020 20, 1140 120, 1260 70"
            stroke="#F26B38"
            strokeWidth="2"
            strokeDasharray="10 12"
            animate={{ strokeDashoffset: [0, -88] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
          />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-orangebrand font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Looking Ahead</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-[1.1] tracking-tight text-cream">
              Curious by nature.{' '}
              <span className="font-editorial italic font-medium text-orangebrand">
                Driven by engineering.
              </span>
            </h2>

            <p className="mt-4 text-[15px] sm:text-base text-cream/75 leading-relaxed">
              I&apos;m looking forward to learning from experienced engineers, collaborating with
              talented teams, and contributing to software that makes a meaningful difference.
            </p>
          </div>

          {onNavigate && (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('projects')}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-orangebrand text-softwhite text-sm font-semibold hover:bg-cream hover:text-navy transition-colors"
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-cream/25 text-cream text-sm font-semibold hover:border-orangebrand hover:text-orangebrand transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Contact</span>
              </motion.button>
            </div>
          )}
        </div>
      </section>
    </article>
  );
}
