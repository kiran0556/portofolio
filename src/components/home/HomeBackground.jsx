import { motion } from 'framer-motion';

const PARTICLES = [
  { x: '6%', y: '18%', size: 7, dur: 10, delay: 0 },
  { x: '18%', y: '74%', size: 5, dur: 12, delay: 0.7 },
  { x: '36%', y: '12%', size: 5, dur: 9, delay: 0.3 },
  { x: '50%', y: '86%', size: 6, dur: 13, delay: 1.4 },
  { x: '64%', y: '24%', size: 4, dur: 11, delay: 0.9 },
  { x: '84%', y: '16%', size: 7, dur: 12, delay: 0.5 },
  { x: '92%', y: '68%', size: 5, dur: 10, delay: 1.7 },
  { x: '76%', y: '84%', size: 4, dur: 14, delay: 2.1 },
];

export default function HomeBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {/* Drifting ambient color washes */}
      <motion.div
        animate={{ x: [0, 44, 0], y: [0, -28, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-orangebrand/[0.11] blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -36, 0], y: [0, 30, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-28 -right-24 w-[28rem] h-[28rem] rounded-full bg-navy/[0.08] blur-3xl"
      />

      {/* Animated flowing curved lines */}
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-80"
      >
        <motion.path
          d="M -60 540 C 260 360, 520 660, 880 420 C 1160 230, 1320 340, 1520 180"
          stroke="#F26B38"
          strokeOpacity="0.24"
          strokeWidth="2.5"
          strokeDasharray="12 12"
          animate={{ strokeDashoffset: [0, -96] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M -40 160 C 320 260, 540 40, 920 180 C 1220 290, 1360 120, 1500 220"
          stroke="#17283F"
          strokeOpacity="0.14"
          strokeWidth="1.8"
          strokeDasharray="8 14"
          animate={{ strokeDashoffset: [0, 88] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        />
      </svg>

      {/* Rotating subtle dashed geometric ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="hidden lg:block absolute top-1/2 -translate-y-1/2 right-[8%] w-[440px] h-[440px] rounded-full border border-dashed border-orangebrand/20"
      />

      {/* Floating geometric outlines */}
      <motion.div
        animate={{ y: [-12, 12, -12], rotate: [0, 18, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden sm:block absolute top-[18%] left-[44%] w-10 h-10 border-2 border-orangebrand/25 rounded-lg"
      />
      <motion.div
        animate={{ y: [12, -12, 12], rotate: [0, -18, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden sm:block absolute bottom-[16%] left-[7%] w-12 h-12 border-2 border-navy/15 rounded-full"
      />

      {/* Ambient floating particles */}
      {PARTICLES.map((p, i) => (
        <motion.span
          key={i}
          initial={{ y: 0, opacity: 0.25 }}
          animate={{ y: [-12, 12, -12], opacity: [0.22, 0.58, 0.22] }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
          }}
          className={`absolute rounded-full ${
            i % 2 === 0 ? 'bg-orangebrand/55' : 'bg-navy/30'
          }`}
        />
      ))}
    </div>
  );
}
