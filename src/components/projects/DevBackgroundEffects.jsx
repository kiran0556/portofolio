import { motion } from 'framer-motion';

const DEV_TOKENS = [
  { text: '</>', x: '3%', y: '14%', size: 'text-sm', color: '#F26B38', duration: 11, delay: 0 },
  { text: '{ }', x: '91%', y: '16%', size: 'text-base', color: '#6366F1', duration: 13, delay: 1.2 },
  { text: 'const', x: '12%', y: '84%', size: 'text-[11px]', color: '#0D9488', duration: 14, delay: 0.6 },
  { text: '=>', x: '86%', y: '80%', size: 'text-sm', color: '#E11D48', duration: 10, delay: 2.1 },
  { text: 'API', x: '48%', y: '6%', size: 'text-[11px]', color: '#0284C7', duration: 12, delay: 0.9 },
  { text: 'git', x: '4%', y: '54%', size: 'text-[11px]', color: '#6366F1', duration: 15, delay: 1.6 },
  { text: '01', x: '94%', y: '48%', size: 'text-xs', color: '#0D9488', duration: 11, delay: 0.4 },
  { text: '[]', x: '52%', y: '91%', size: 'text-sm', color: '#F26B38', duration: 13, delay: 2.5 },
  { text: 'ML', x: '26%', y: '10%', size: 'text-[11px]', color: '#E11D48', duration: 14, delay: 1.4 },
  { text: 'async', x: '74%', y: '8%', size: 'text-[11px]', color: '#0D9488', duration: 12, delay: 0.3 },
];

const DATA_PARTICLES = [
  { left: '8%', top: '76%', size: 6, color: '#F26B38', delay: 0, duration: 7.5 },
  { left: '22%', top: '88%', size: 5, color: '#14B8A6', delay: 1.3, duration: 8.2 },
  { left: '38%', top: '82%', size: 4, color: '#818CF8', delay: 2.1, duration: 7.0 },
  { left: '64%', top: '86%', size: 6, color: '#F472B6', delay: 0.8, duration: 8.8 },
  { left: '79%', top: '78%', size: 5, color: '#38BDF8', delay: 1.9, duration: 7.4 },
  { left: '92%', top: '70%', size: 4, color: '#FBBF24', delay: 2.7, duration: 8.0 },
];

export default function DevBackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {/* Subtle architectural dot grid */}
      <div
        className="absolute inset-0 opacity-[0.42]"
        style={{
          backgroundImage: 'radial-gradient(rgba(23, 40, 63, 0.085) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Pretty drifting multi-color aurora washes */}
      <motion.div
        animate={{ x: [0, 42, -12, 0], y: [0, -26, 18, 0], scale: [1, 1.14, 0.96, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 -left-24 w-[24rem] h-[24rem] rounded-full bg-[#F26B38]/[0.18] blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -36, 18, 0], y: [0, 28, -14, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[12%] -right-24 w-[24rem] h-[24rem] rounded-full bg-[#818CF8]/[0.19] blur-3xl"
      />
      <motion.div
        animate={{ x: [0, 30, -20, 0], y: [0, -20, 14, 0], scale: [1, 1.1, 0.95, 1] }}
        transition={{ duration: 21, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-24 left-[18%] w-[26rem] h-[26rem] rounded-full bg-[#14B8A6]/[0.18] blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -28, 16, 0], y: [0, -24, 16, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-16 -right-16 w-[22rem] h-[22rem] rounded-full bg-[#F472B6]/[0.16] blur-3xl"
      />

      {/* Slowly rotating subtle dashed orbit ring accents */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
        className="hidden lg:block absolute -top-28 -right-28 w-[360px] h-[360px] rounded-full border border-dashed border-[#6366F1]/20"
      >
        <span className="absolute top-1/2 -left-1.5 w-3 h-3 rounded-full bg-[#6366F1]/45 shadow-[0_0_12px_rgba(99,102,241,0.5)]" />
      </motion.div>
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
        className="hidden lg:block absolute -bottom-32 -left-24 w-[320px] h-[320px] rounded-full border border-dashed border-[#0D9488]/20"
      >
        <span className="absolute -top-1.5 left-1/2 w-2.5 h-2.5 rounded-full bg-[#0D9488]/45 shadow-[0_0_10px_rgba(13,148,136,0.5)]" />
      </motion.div>

      {/* Flowing animated SVG ribbon paths */}
      <svg
        viewBox="0 0 1200 600"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-60"
      >
        <motion.path
          d="M -60 430 C 220 200, 540 520, 880 230 C 1050 90, 1150 210, 1260 120"
          stroke="url(#projectsWaveOne)"
          strokeWidth="2.2"
          strokeDasharray="10 14"
          animate={{ strokeDashoffset: [0, -96] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M -60 150 C 280 340, 620 40, 960 320 C 1090 420, 1180 280, 1260 350"
          stroke="url(#projectsWaveTwo)"
          strokeWidth="1.8"
          strokeDasharray="8 14"
          animate={{ strokeDashoffset: [0, 88] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        />
        <defs>
          <linearGradient id="projectsWaveOne" x1="0" y1="0" x2="1200" y2="0">
            <stop offset="0%" stopColor="#F26B38" stopOpacity="0.32" />
            <stop offset="50%" stopColor="#E11D48" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0.32" />
          </linearGradient>
          <linearGradient id="projectsWaveTwo" x1="0" y1="0" x2="1200" y2="0">
            <stop offset="0%" stopColor="#0D9488" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#818CF8" stopOpacity="0.3" />
          </linearGradient>
        </defs>
      </svg>

      {/* Subtle floating colorful developer syntax tokens */}
      {DEV_TOKENS.map((tok, i) => (
        <motion.span
          key={tok.text + i}
          initial={{ y: 0, opacity: 0.2 }}
          animate={{ y: [-12, 12, -12], opacity: [0.16, 0.36, 0.16] }}
          transition={{
            duration: tok.duration,
            delay: tok.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ left: tok.x, top: tok.y, color: tok.color }}
          className={`absolute font-mono font-semibold select-none ${tok.size}`}
        >
          {tok.text}
        </motion.span>
      ))}

      {/* Rising glowing data sparkle particles */}
      {DATA_PARTICLES.map((p, idx) => (
        <motion.span
          key={idx}
          animate={{
            y: [0, -90, -180],
            opacity: [0, 0.65, 0],
            scale: [0.7, 1.15, 0.5],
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
          className="absolute rounded-full"
        />
      ))}
    </div>
  );
}
