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

const INTERESTS = [
  {
    id: 'build',
    index: '01',
    tag: 'BUILD',
    title: 'Full-Stack Applications & Intelligent Solutions',
    summary:
      'I build responsive web apps with the MERN stack and Python—from database schemas and REST APIs to clean, user-friendly interfaces.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs'],
    accent: '#F26B38',
    accentTo: '#FB923C',
    cardBg: 'from-[#FFF9F5] via-[#FFFEFC] to-[#FFF1E8]',
    borderColor: 'rgba(242, 107, 56, 0.22)',
    pillBg: 'rgba(242, 107, 56, 0.10)',
    pillText: '#C2410C',
    pillBorder: 'rgba(242, 107, 56, 0.22)',
    glow: 'rgba(242, 107, 56, 0.24)',
    icon: Layers,
    iconAnim: { y: [0, -3, 0] },
    iconDuration: 3.4,
  },
  {
    id: 'explore',
    index: '02',
    tag: 'EXPLORE',
    title: 'Data, Artificial Intelligence & Machine Learning',
    summary:
      'I love uncovering insights from data and strengthening my foundations in statistics, predictive modeling, and practical ML workflows.',
    tags: ['Python', 'Data Analysis', 'Statistics', 'Machine Learning'],
    accent: '#0D9488',
    accentTo: '#2DD4BF',
    cardBg: 'from-[#F2FDFA] via-[#FFFEFC] to-[#E6FAF5]',
    borderColor: 'rgba(13, 148, 136, 0.22)',
    pillBg: 'rgba(13, 148, 136, 0.10)',
    pillText: '#0F766E',
    pillBorder: 'rgba(13, 148, 136, 0.22)',
    glow: 'rgba(13, 148, 136, 0.24)',
    icon: Cpu,
    iconAnim: { rotate: [0, 8, -8, 0] },
    iconDuration: 5.2,
  },
  {
    id: 'share',
    index: '03',
    tag: 'SHARE',
    title: 'Technical Mentor & Collaborator',
    summary:
      'I mentored 15+ students in Python, Web Development, and DSA through practical sessions, code reviews, and collaborative debugging.',
    tags: ['15+ Students', 'Code Reviews', 'DSA', 'Teamwork'],
    accent: '#E11D48',
    accentTo: '#FB7185',
    cardBg: 'from-[#FFF5F7] via-[#FFFEFC] to-[#FFE9EE]',
    borderColor: 'rgba(225, 29, 72, 0.20)',
    pillBg: 'rgba(225, 29, 72, 0.09)',
    pillText: '#BE123C',
    pillBorder: 'rgba(225, 29, 72, 0.20)',
    glow: 'rgba(225, 29, 72, 0.22)',
    icon: Users,
    iconAnim: { y: [0, -3, 0] },
    iconDuration: 3.8,
  },
  {
    id: 'grow',
    index: '04',
    tag: 'GROW',
    title: 'Well-Rounded Software Engineer',
    summary:
      'Focused on joining a collaborative team to ship reliable software while growing in DSA, system fundamentals, and emerging tech.',
    tags: ['Problem Solving', 'Clean Code', 'Continuous Learning'],
    accent: '#6366F1',
    accentTo: '#A78BFA',
    cardBg: 'from-[#F6F5FF] via-[#FFFEFC] to-[#ECEAFF]',
    borderColor: 'rgba(99, 102, 241, 0.22)',
    pillBg: 'rgba(99, 102, 241, 0.10)',
    pillText: '#4338CA',
    pillBorder: 'rgba(99, 102, 241, 0.22)',
    glow: 'rgba(99, 102, 241, 0.24)',
    icon: TrendingUp,
    iconAnim: { y: [2, -3, 2], x: [-1, 2, -1] },
    iconDuration: 3.2,
  },
];

const JOURNEY_MILESTONES = [
  {
    index: '01',
    badge: 'Foundation',
    title: 'Computer Science & Engineering',
    description:
      'Final-year B.Tech CSE student at SVR Engineering College (2027 graduation cohort).',
    accent: '#F26B38',
    accentTo: '#FB923C',
    cardBg: 'from-[#FFF9F4] to-[#FFF0E6]',
    border: 'rgba(242, 107, 56, 0.24)',
    icon: GraduationCap,
  },
  {
    index: '02',
    badge: 'Web Craft',
    title: 'Full-Stack Development',
    description:
      'Building practical web applications using the MERN stack and modern JavaScript.',
    accent: '#0D9488',
    accentTo: '#2DD4BF',
    cardBg: 'from-[#F3FDFB] to-[#E5FAF4]',
    border: 'rgba(13, 148, 136, 0.24)',
    icon: Layers,
  },
  {
    index: '03',
    badge: 'Intelligence',
    title: 'Python & Data Science',
    description:
      'Exploring data analysis, machine learning, and intelligent Python applications.',
    accent: '#6366F1',
    accentTo: '#A78BFA',
    cardBg: 'from-[#F7F6FF] to-[#ECEAFF]',
    border: 'rgba(99, 102, 241, 0.24)',
    icon: Cpu,
  },
  {
    index: '04',
    badge: 'Real World',
    title: 'Projects & Practical Experience',
    description:
      'Shipping real-world academic and personal software built for actual use.',
    accent: '#E11D48',
    accentTo: '#FB7185',
    cardBg: 'from-[#FFF5F7] to-[#FFE8EE]',
    border: 'rgba(225, 29, 72, 0.22)',
    icon: Compass,
  },
  {
    index: '05',
    badge: 'Community',
    title: 'Technical Mentoring',
    description:
      'Guiding 15+ students in Python, Web Development, and Data Structures & Algorithms.',
    accent: '#0284C7',
    accentTo: '#38BDF8',
    cardBg: 'from-[#F2F9FF] to-[#E6F4FE]',
    border: 'rgba(2, 132, 199, 0.24)',
    icon: Users,
  },
];

const HIGHLIGHTS = [
  {
    value: '2027',
    label: 'B.Tech CSE Graduation',
    sublabel: 'SVR Engineering College',
    accent: '#F26B38',
    gradient: 'from-[#F26B38]/12 via-[#FDBA74]/10 to-transparent',
    border: 'rgba(242, 107, 56, 0.25)',
  },
  {
    value: '15+',
    label: 'Students Mentored',
    sublabel: 'Python · Web · DSA',
    accent: '#0D9488',
    gradient: 'from-[#0D9488]/12 via-[#5EEAD4]/10 to-transparent',
    border: 'rgba(13, 148, 136, 0.25)',
  },
  {
    value: '4+',
    label: 'Featured Projects',
    sublabel: 'Full-Stack & AI/ML',
    accent: '#6366F1',
    gradient: 'from-[#6366F1]/12 via-[#C4B5FD]/10 to-transparent',
    border: 'rgba(99, 102, 241, 0.25)',
  },
];

const QUOTE_PARTICLES = [
  { left: '12%', top: '78%', size: 6, color: '#FDBA74', delay: 0, duration: 5.5 },
  { left: '28%', top: '86%', size: 4, color: '#5EEAD4', delay: 1.1, duration: 6.2 },
  { left: '48%', top: '82%', size: 5, color: '#F9A8D4', delay: 2.0, duration: 5.8 },
  { left: '68%', top: '74%', size: 7, color: '#C4B5FD', delay: 0.6, duration: 6.8 },
  { left: '84%', top: '84%', size: 4, color: '#7DD3FC', delay: 1.7, duration: 5.3 },
  { left: '90%', top: '52%', size: 5, color: '#FDE68A', delay: 2.6, duration: 6.0 },
];

export default function About({ onNavigate }) {
  return (
    <article
      id="about"
      className="flex-1 w-full bg-cream text-navy overflow-x-hidden"
    >
      {/* =====================================================================
          SECTION 1 — HERO & ANIMATED AURORA QUOTE CARD
         ===================================================================== */}
      <section className="relative bg-softwhite border-b border-navy/10 overflow-hidden">
        {/* Soft dot texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.45]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(23, 40, 63, 0.08) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
        />

        {/* Pretty multi-color drifting ambient aurora washes */}
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 44, -12, 0], y: [0, -28, 18, 0], scale: [1, 1.12, 0.96, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-28 -left-24 w-[24rem] h-[24rem] rounded-full bg-[#F26B38]/[0.16] blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -34, 20, 0], y: [0, 26, -16, 0], scale: [1, 1.08, 1.02, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-4 left-[34%] w-[20rem] h-[20rem] rounded-full bg-[#F472B6]/[0.14] blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -40, 14, 0], y: [0, 24, -22, 0], scale: [1, 1.14, 0.95, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-28 right-[6%] w-[24rem] h-[24rem] rounded-full bg-[#14B8A6]/[0.16] blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 26, -20, 0], y: [0, -20, 14, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-16 right-[12%] w-[19rem] h-[19rem] rounded-full bg-[#818CF8]/[0.16] blur-3xl"
        />

        {/* Delicate flowing ribbon curves */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 420"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-70"
        >
          <motion.path
            d="M -40 315 C 240 165, 560 395, 890 175 C 1050 80, 1140 165, 1260 110"
            stroke="#F26B38"
            strokeOpacity="0.22"
            strokeWidth="2"
            strokeDasharray="10 12"
            animate={{ strokeDashoffset: [0, -88] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          />
          <motion.path
            d="M -40 115 C 290 230, 620 45, 960 215 C 1100 280, 1180 220, 1260 250"
            stroke="#0D9488"
            strokeOpacity="0.18"
            strokeWidth="1.6"
            strokeDasharray="8 14"
            animate={{ strokeDashoffset: [0, 88] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left — Clean Headline & Concise Intro */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-orangebrand/30 shadow-sm font-mono text-[10.5px] uppercase tracking-[0.2em] text-orangebrand font-semibold mb-5"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orangebrand opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orangebrand" />
                </span>
                <span>About Me</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05, ease: EASE_EDITORIAL }}
                className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-semibold leading-[1.08] tracking-[-0.025em] text-navy"
              >
                Engineering ideas into{' '}
                <span className="font-editorial italic font-medium bg-gradient-to-r from-[#F26B38] via-[#E11D48] to-[#6366F1] bg-clip-text text-transparent">
                  meaningful solutions.
                </span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.12, ease: EASE_EDITORIAL }}
                className="mt-6 space-y-3.5 text-[15px] sm:text-[16px] text-slatebrand leading-[1.72] max-w-2xl"
              >
                <p>
                  I&apos;m a final-year Computer Science &amp; Engineering student at{' '}
                  <strong className="text-navy font-semibold">SVR Engineering College</strong>,
                  focused on building practical software that solves real-world problems.
                </p>
                <p>
                  I work across Full-Stack Development (MERN &amp; Python) while exploring Data
                  Science, AI, and Machine Learning—turning curiosity into clean, useful products.
                </p>
              </motion.div>

              {/* Quick subtle focus tags for instant scannability */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.46, delay: 0.18, ease: EASE_EDITORIAL }}
                className="mt-6 flex flex-wrap items-center gap-2"
              >
                {[
                  { label: 'MERN Stack', color: '#F26B38' },
                  { label: 'Python & ML', color: '#0D9488' },
                  { label: 'Data Science', color: '#6366F1' },
                  { label: 'Mentoring (15+)', color: '#E11D48' },
                ].map((chip) => (
                  <span
                    key={chip.label}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-navy/10 text-xs font-medium text-navy/85 shadow-sm"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: chip.color }}
                    />
                    {chip.label}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Right — Signature Animated Aurora Quote Card (clearly visible!) */}
            <motion.aside
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.14, ease: EASE_EDITORIAL }}
              className="lg:col-span-5"
            >
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative p-[2.5px] rounded-[22px] overflow-hidden shadow-[0_26px_55px_-20px_rgba(91,80,214,0.42),0_16px_36px_-18px_rgba(242,107,56,0.35)]"
              >
                {/* Rotating luminous gradient border ring */}
                <div
                  aria-hidden="true"
                  className="quote-border-spinner pointer-events-none absolute -inset-[65%]"
                  style={{
                    background:
                      'conic-gradient(from 0deg, #F26B38, #F472B6, #818CF8, #2DD4BF, #FBBF24, #F26B38)',
                  }}
                />

                {/* Card Inner Surface with living animated aurora background */}
                <div className="relative rounded-[20px] about-aurora-text-bg p-7 sm:p-9 overflow-hidden text-white">
                  {/* Clearly visible drifting colorful mesh orbs inside the quote card */}
                  <motion.div
                    aria-hidden="true"
                    animate={{
                      x: ['-10%', '28%', '-4%', '-10%'],
                      y: ['-12%', '24%', '42%', '-12%'],
                      scale: [1, 1.25, 0.95, 1],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute -top-10 -left-10 w-52 h-52 rounded-full bg-[#F26B38]/65 blur-2xl"
                  />
                  <motion.div
                    aria-hidden="true"
                    animate={{
                      x: ['12%', '-28%', '6%', '12%'],
                      y: ['18%', '-22%', '10%', '18%'],
                      scale: [1, 1.2, 1.05, 1],
                    }}
                    transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute -bottom-12 -right-8 w-56 h-56 rounded-full bg-[#2DD4BF]/60 blur-2xl"
                  />
                  <motion.div
                    aria-hidden="true"
                    animate={{
                      x: ['0%', '24%', '-22%', '0%'],
                      y: ['0%', '-26%', '16%', '0%'],
                      scale: [1, 1.3, 0.9, 1],
                    }}
                    transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute top-1/3 left-1/4 w-44 h-44 rounded-full bg-[#A78BFA]/55 blur-2xl"
                  />
                  <motion.div
                    aria-hidden="true"
                    animate={{
                      x: ['-8%', '18%', '-14%', '-8%'],
                      y: ['6%', '-18%', '14%', '6%'],
                      scale: [0.9, 1.18, 0.95, 0.9],
                    }}
                    transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute top-4 right-8 w-36 h-36 rounded-full bg-[#F472B6]/45 blur-2xl"
                  />

                  {/* Subtle diagonal shimmer light sweep */}
                  <div
                    aria-hidden="true"
                    className="quote-shimmer-sweep pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  />

                  {/* Soft animated floating bokeh / sparkle particles */}
                  {QUOTE_PARTICLES.map((p, idx) => (
                    <motion.span
                      key={idx}
                      aria-hidden="true"
                      animate={{
                        y: [0, -70, -130],
                        opacity: [0, 0.85, 0],
                        scale: [0.7, 1.15, 0.6],
                      }}
                      transition={{
                        duration: p.duration,
                        delay: p.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      style={{
                        left: p.left,
                        top: p.top,
                        width: p.size,
                        height: p.size,
                        backgroundColor: p.color,
                        boxShadow: `0 0 12px ${p.color}`,
                      }}
                      className="pointer-events-none absolute rounded-full"
                    />
                  ))}

                  {/* Delicate moving wave line at bottom of quote card */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 420 90"
                    fill="none"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-20 opacity-40"
                  >
                    <motion.path
                      d="M -20 62 C 80 18, 175 88, 285 38 C 350 10, 395 55, 440 34"
                      stroke="#FFFFFF"
                      strokeOpacity="0.55"
                      strokeWidth="1.5"
                      strokeDasharray="6 8"
                      animate={{ strokeDashoffset: [0, -56] }}
                      transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
                    />
                  </svg>

                  {/* Soft dark veil for crystal-clear typography contrast */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0F1E33]/38 via-[#0F1E33]/22 to-[#0F1E33]/42"
                  />

                  {/* Quote Content */}
                  <div className="relative z-10">
                    <motion.span
                      aria-hidden="true"
                      animate={{ scale: [1, 1.08, 1], opacity: [0.78, 1, 0.78] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      className="font-editorial text-7xl leading-none text-[#FDE68A] drop-shadow-[0_2px_12px_rgba(253,230,138,0.45)] block -mb-5 -ml-1 select-none"
                    >
                      &ldquo;
                    </motion.span>

                    <blockquote className="font-editorial italic text-[1.18rem] sm:text-[1.32rem] text-white leading-[1.55] drop-shadow-[0_1px_8px_rgba(15,23,42,0.45)]">
                      Great engineering comes from continuous learning, clear thinking, and taking
                      ownership of every problem until it becomes a solution.
                    </blockquote>

                    <div className="mt-6 pt-4 border-t border-white/25 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/90 font-semibold">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5EEAD4] opacity-80" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#5EEAD4]" />
                        </span>
                        <span>Personal Philosophy</span>
                      </div>
                      <Sparkles className="w-4 h-4 text-[#FDE68A]" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 — QUICK HIGHLIGHTS RIBBON (Simple, Colorful, Scannable)
         ===================================================================== */}
      <section className="relative bg-cream border-b border-navy/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F26B38]/[0.04] via-[#14B8A6]/[0.04] to-[#6366F1]/[0.05]"
        />
        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-9 sm:py-11">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.44, delay: 0.08 + idx * 0.08, ease: EASE_EDITORIAL }}
                whileHover={{ y: -4, scale: 1.015 }}
                style={{ borderColor: item.border }}
                className={`relative rounded-2xl border bg-gradient-to-br ${item.gradient} bg-softwhite/85 backdrop-blur-md px-6 py-5 sm:py-6 shadow-[0_12px_30px_-22px_rgba(23,40,63,0.2)] overflow-hidden transition-shadow hover:shadow-[0_18px_36px_-20px_rgba(23,40,63,0.24)]`}
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: item.accent }}
                  className="absolute top-0 left-0 right-0 h-[3px]"
                />
                <div className="flex items-baseline justify-between gap-3">
                  <div
                    style={{ color: item.accent }}
                    className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-none"
                  >
                    {item.value}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slatebrand">
                    {item.sublabel}
                  </span>
                </div>
                <div className="mt-2 text-sm font-medium text-navy/85">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3 — ENGINEERING INTERESTS (Pretty Pastel Glass Cards)
         ===================================================================== */}
      <section className="relative bg-cream border-b border-navy/10 overflow-hidden">
        {/* Delicate dot texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.42]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(99, 102, 241, 0.14) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        {/* Dreamy drifting pastel aurora orbs */}
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 38, -10, 0], y: [0, -28, 16, 0], scale: [1, 1.14, 0.96, 1] }}
          transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-6 -left-24 w-[24rem] h-[24rem] rounded-full bg-[#FDBA74]/[0.24] blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -34, 18, 0], y: [0, 28, -14, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-1/3 -right-24 w-[26rem] h-[26rem] rounded-full bg-[#5EEAD4]/[0.22] blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 28, -16, 0], y: [0, 20, -18, 0], scale: [1, 1.15, 0.94, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-16 left-[18%] w-[24rem] h-[24rem] rounded-full bg-[#C4B5FD]/[0.24] blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -22, 14, 0], y: [0, -16, 12, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-10 right-[22%] w-[18rem] h-[18rem] rounded-full bg-[#FBCFE8]/[0.28] blur-3xl"
        />

        {/* Delicate flowing decorative ribbon */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 500"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
        >
          <motion.path
            d="M -60 400 C 260 120, 620 460, 940 160 C 1080 40, 1180 140, 1260 80"
            stroke="url(#interestsRibbon)"
            strokeWidth="2.2"
            strokeDasharray="10 14"
            animate={{ strokeDashoffset: [0, -96] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
          />
          <defs>
            <linearGradient id="interestsRibbon" x1="0" y1="0" x2="1200" y2="0">
              <stop offset="0%" stopColor="#F26B38" stopOpacity="0.35" />
              <stop offset="45%" stopColor="#E11D48" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#0D9488" stopOpacity="0.35" />
            </linearGradient>
          </defs>
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-[#F26B38]/25 shadow-sm font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#E11D48] font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#F26B38]" />
              <span>Engineering Interests</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-navy tracking-tight leading-[1.12]">
              What defines how I{' '}
              <span className="font-editorial italic font-medium bg-gradient-to-r from-[#F26B38] via-[#E11D48] to-[#6366F1] bg-clip-text text-transparent">
                build &amp; learn.
              </span>
            </h2>
            <p className="mt-3 text-[15px] text-slatebrand leading-relaxed">
              Four core pillars shaping my projects, curiosity, and teamwork.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
            {INTERESTS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.48,
                    delay: 0.08 + idx * 0.08,
                    ease: EASE_EDITORIAL,
                  }}
                  whileHover={{ y: -7, scale: 1.012 }}
                  style={{
                    borderColor: card.borderColor,
                    '--hover-glow': card.glow,
                  }}
                  className={`group relative rounded-[24px] bg-gradient-to-br ${card.cardBg} backdrop-blur-md border p-7 sm:p-8 shadow-[0_16px_40px_-24px_rgba(23,40,63,0.18)] hover:shadow-[0_28px_54px_-22px_var(--hover-glow)] transition-all duration-300 overflow-hidden flex flex-col justify-between`}
                >
                  {/* Top glowing gradient accent stripe */}
                  <span
                    aria-hidden="true"
                    style={{
                      background: `linear-gradient(90deg, ${card.accent}, ${card.accentTo})`,
                    }}
                    className="absolute top-0 left-0 right-0 h-[4px]"
                  />

                  {/* Subtle diagonal shimmer sweep on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-2/3 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent skew-x-[-18deg] opacity-0 group-hover:opacity-100 group-hover:translate-x-[340%] transition-all duration-1000 ease-out"
                  />

                  {/* Soft oversized watermark icon in bottom-right */}
                  <Icon
                    aria-hidden="true"
                    style={{ color: card.accent }}
                    className="pointer-events-none absolute -bottom-6 -right-6 w-36 h-36 opacity-[0.055] group-hover:opacity-[0.095] group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500"
                  />

                  {/* Corner luminous bloom */}
                  <span
                    aria-hidden="true"
                    style={{
                      background: `radial-gradient(circle, ${card.glow} 0%, transparent 70%)`,
                    }}
                    className="pointer-events-none absolute -top-12 -right-12 w-44 h-44 rounded-full opacity-70 group-hover:scale-125 transition-transform duration-500"
                  />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-4 mb-6">
                      {/* Glowing gradient icon medallion */}
                      <motion.div
                        animate={card.iconAnim}
                        transition={{
                          duration: card.iconDuration,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        style={{
                          background: `linear-gradient(135deg, ${card.accent}, ${card.accentTo})`,
                          boxShadow: `0 12px 24px -10px ${card.glow}`,
                        }}
                        className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shrink-0"
                      >
                        <Icon className="w-6 h-6" />
                      </motion.div>

                      <div className="flex flex-col items-end gap-1">
                        <span
                          style={{
                            color: card.pillText,
                            backgroundColor: card.pillBg,
                            borderColor: card.pillBorder,
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-mono text-[10px] uppercase tracking-[0.18em] font-semibold"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: card.accent }}
                          />
                          {card.tag}
                        </span>
                        <span
                          style={{ color: card.accent }}
                          className="font-display text-2xl font-bold leading-none opacity-[0.22] select-none"
                        >
                          {card.index}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-display text-xl sm:text-[1.42rem] font-semibold text-navy leading-snug">
                      {card.title}
                    </h3>

                    <p className="mt-3 text-[14.5px] sm:text-[15px] text-navy/70 leading-relaxed">
                      {card.summary}
                    </p>
                  </div>

                  {/* Harmonious tinted skill pills */}
                  <div className="relative z-10 mt-6 pt-4 border-t border-navy/8 flex flex-wrap gap-2">
                    {card.tags.map((t) => (
                      <span
                        key={t}
                        style={{
                          backgroundColor: card.pillBg,
                          color: card.pillText,
                          borderColor: card.pillBorder,
                        }}
                        className="px-3 py-1 rounded-full border text-[11.5px] font-semibold tracking-tight transition-transform group-hover:translate-y-[-1px]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4 — MY JOURNEY (Pretty Alternating Storybook Timeline)
         ===================================================================== */}
      <section className="relative bg-softwhite border-b border-navy/10 overflow-hidden">
        {/* Soft dreamy watercolor washes */}
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -30, 12, 0], y: [0, 26, -12, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-14 right-[4%] w-[24rem] h-[24rem] rounded-full bg-[#C4B5FD]/[0.24] blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 32, -10, 0], y: [0, -22, 14, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-16 left-[2%] w-[24rem] h-[24rem] rounded-full bg-[#5EEAD4]/[0.22] blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 20, -18, 0], y: [0, 16, -16, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-1/2 left-[38%] w-[20rem] h-[20rem] rounded-full bg-[#FBCFE8]/[0.24] blur-3xl"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-[#0D9488]/25 shadow-sm font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#0D9488] font-semibold mb-4">
              <Compass className="w-3.5 h-3.5" />
              <span>My Journey</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-navy tracking-tight leading-[1.12]">
              A story of continuous{' '}
              <span className="font-editorial italic font-medium bg-gradient-to-r from-[#0D9488] via-[#6366F1] to-[#E11D48] bg-clip-text text-transparent">
                learning &amp; building.
              </span>
            </h2>
            <p className="mt-3 text-[15px] text-slatebrand leading-relaxed">
              Every step added a new skill, perspective, and reason to keep creating.
            </p>
          </div>

          <div className="relative">
            {/* Flowing glowing timeline spine (left on mobile, centered on md+) */}
            <div
              aria-hidden="true"
              className="absolute left-[23px] md:left-1/2 md:-translate-x-1/2 top-4 bottom-8 w-[4px] rounded-full bg-gradient-to-b from-[#F26B38]/25 via-[#6366F1]/25 to-[#0284C7]/25 overflow-hidden"
            >
              <motion.div
                animate={{ y: ['-100%', '260%'] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'linear' }}
                className="w-full h-1/3 rounded-full bg-gradient-to-b from-transparent via-[#F26B38] to-[#0D9488] shadow-[0_0_14px_rgba(242,107,56,0.7)]"
              />
            </div>

            <div className="space-y-6 md:space-y-8">
              {JOURNEY_MILESTONES.map((step, idx) => {
                const Icon = step.icon;
                const isLeft = idx % 2 === 0;
                return (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.46,
                      delay: 0.08 + idx * 0.08,
                      ease: EASE_EDITORIAL,
                    }}
                    className="relative grid grid-cols-1 md:grid-cols-2 items-center gap-4 md:gap-12 pl-16 md:pl-0 group"
                  >
                    {/* Glowing circular milestone medallion on the spine */}
                    <div
                      aria-hidden="true"
                      className="absolute left-[2px] md:left-1/2 md:-translate-x-1/2 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center"
                    >
                      <motion.span
                        animate={{ scale: [1, 1.55, 1], opacity: [0.42, 0, 0.42] }}
                        transition={{
                          duration: 2.8,
                          delay: idx * 0.45,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        style={{ backgroundColor: step.accent }}
                        className="absolute w-11 h-11 rounded-full"
                      />
                      <span
                        style={{
                          background: `linear-gradient(135deg, ${step.accent}, ${step.accentTo})`,
                          boxShadow: `0 8px 22px -6px ${step.accent}88`,
                        }}
                        className="relative w-11 h-11 rounded-full border-[3px] border-softwhite flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-110"
                      >
                        <Icon className="w-[18px] h-[18px]" />
                      </span>
                    </div>

                    {/* Card positioned alternating left / right on desktop */}
                    <div
                      className={
                        isLeft
                          ? 'md:col-start-1 md:pr-5 md:text-right'
                          : 'md:col-start-2 md:pl-5 md:text-left'
                      }
                    >
                      <motion.div
                        whileHover={{ y: -5, scale: 1.015 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                        style={{
                          borderColor: step.border,
                        }}
                        className={`relative rounded-2xl bg-gradient-to-br ${step.cardBg} backdrop-blur-md border p-6 shadow-[0_14px_34px_-22px_rgba(23,40,63,0.18)] hover:shadow-[0_22px_42px_-20px_rgba(23,40,63,0.22)] transition-shadow overflow-hidden`}
                      >
                        {/* Spine-facing glowing accent edge */}
                        <span
                          aria-hidden="true"
                          style={{
                            background: `linear-gradient(180deg, ${step.accent}, ${step.accentTo})`,
                          }}
                          className={`absolute top-0 bottom-0 w-[4px] left-0 ${
                            isLeft ? 'md:left-auto md:right-0' : ''
                          }`}
                        />

                        {/* Soft decorative corner glow */}
                        <span
                          aria-hidden="true"
                          style={{
                            background: `radial-gradient(circle, ${step.accent}24 0%, transparent 72%)`,
                          }}
                          className={`pointer-events-none absolute -top-10 w-32 h-32 rounded-full ${
                            isLeft ? '-left-10 md:left-auto md:-right-10' : '-right-10'
                          }`}
                        />

                        <div
                          className={`relative z-10 flex items-center gap-2.5 mb-2.5 ${
                            isLeft ? 'md:justify-end' : 'justify-start'
                          }`}
                        >
                          <span
                            style={{
                              color: step.accent,
                              backgroundColor: `${step.accent}14`,
                              borderColor: `${step.accent}30`,
                            }}
                            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-mono text-[10px] uppercase tracking-[0.16em] font-semibold"
                          >
                            <span>Step {step.index}</span>
                            <span className="opacity-50">·</span>
                            <span>{step.badge}</span>
                          </span>
                        </div>

                        <h3 className="relative z-10 font-display text-lg sm:text-[1.24rem] font-semibold text-navy leading-snug">
                          {step.title}
                        </h3>

                        <p className="relative z-10 mt-2 text-[14px] sm:text-[14.5px] text-navy/70 leading-relaxed">
                          {step.description}
                        </p>
                      </motion.div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Pretty ending badge at the foot of the timeline */}
            <div className="relative z-20 mt-10 flex justify-start pl-3 md:pl-0 md:justify-center">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 backdrop-blur-md border border-navy/10 shadow-[0_10px_28px_-14px_rgba(99,102,241,0.35)] text-xs font-medium text-navy/85">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0D9488] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gradient-to-r from-[#0D9488] to-[#6366F1]" />
                </span>
                <span>Still learning &amp; building what comes next</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5 — CLOSING CTA WITH VIBRANT AURORA GLOW
         ===================================================================== */}
      <section className="relative bg-navy text-cream overflow-hidden">
        <motion.div
          animate={{ x: [0, 38, 0], y: [0, -24, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-20 w-80 h-80 rounded-full bg-[#F26B38]/[0.24] blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-[#14B8A6]/[0.22] blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 22, -16, 0], y: [0, -14, 14, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-[#818CF8]/[0.16] blur-3xl"
        />

        <svg
          aria-hidden="true"
          viewBox="0 0 1200 180"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
        >
          <motion.path
            d="M -40 122 C 260 28, 520 170, 820 78 C 1020 18, 1140 120, 1260 68"
            stroke="#F26B38"
            strokeWidth="2"
            strokeDasharray="10 12"
            animate={{ strokeDashoffset: [0, -88] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
          />
          <motion.path
            d="M -40 60 C 280 150, 620 20, 940 118 C 1080 155, 1160 80, 1260 96"
            stroke="#5EEAD4"
            strokeWidth="1.5"
            strokeDasharray="8 12"
            animate={{ strokeDashoffset: [0, 80] }}
            transition={{ duration: 13, repeat: Infinity, ease: 'linear' }}
          />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#FDBA74] font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Looking Ahead</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-[1.1] tracking-tight text-cream">
              Curious by nature.{' '}
              <span className="font-editorial italic font-medium bg-gradient-to-r from-[#F26B38] via-[#FDBA74] to-[#5EEAD4] bg-clip-text text-transparent">
                Driven by engineering.
              </span>
            </h2>

            <p className="mt-4 text-[15px] sm:text-base text-cream/78 leading-relaxed">
              Excited to learn from experienced engineers, collaborate with thoughtful teams, and
              build software that makes a real difference.
            </p>
          </div>

          {onNavigate && (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('projects')}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#F26B38] to-[#E11D48] text-white text-sm font-semibold shadow-[0_12px_28px_-10px_rgba(242,107,56,0.55)] hover:shadow-[0_16px_32px_-8px_rgba(242,107,56,0.7)] transition-shadow"
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-cream/25 text-cream text-sm font-semibold hover:border-[#5EEAD4] hover:text-[#5EEAD4] transition-colors"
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
