import { motion } from 'framer-motion';

const DEV_TOKENS = [
  { text: '</>', x: '4%', y: '14%', size: 'text-sm', duration: 11, delay: 0 },
  { text: '{ }', x: '91%', y: '18%', size: 'text-base', duration: 13, delay: 1.2 },
  { text: 'const', x: '18%', y: '82%', size: 'text-[11px]', duration: 14, delay: 0.6 },
  { text: '=>', x: '84%', y: '78%', size: 'text-sm', duration: 10, delay: 2.1 },
  { text: 'API', x: '49%', y: '8%', size: 'text-[11px]', duration: 12, delay: 0.9 },
  { text: 'git', x: '6%', y: '56%', size: 'text-[11px]', duration: 15, delay: 1.6 },
  { text: '01', x: '94%', y: '48%', size: 'text-xs', duration: 11, delay: 0.4 },
  { text: '[]', x: '52%', y: '90%', size: 'text-sm', duration: 13, delay: 2.5 },
];

export default function DevBackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {/* Soft warm architectural ambient washes */}
      <motion.div
        animate={{ x: [0, 24, 0], y: [0, -16, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-orangebrand/[0.08] blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -20, 0], y: [0, 18, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-navy/[0.07] blur-3xl"
      />

      {/* Subtle architectural dot grid */}
      <div
        className="absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage: 'radial-gradient(rgba(23, 40, 63, 0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Floating subtle developer syntax tokens */}
      {DEV_TOKENS.map((tok, i) => (
        <motion.span
          key={tok.text + i}
          initial={{ y: 0, opacity: 0.14 }}
          animate={{ y: [-10, 10, -10], opacity: [0.1, 0.24, 0.1] }}
          transition={{
            duration: tok.duration,
            delay: tok.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ left: tok.x, top: tok.y }}
          className={`absolute font-mono font-semibold text-navy/40 select-none ${tok.size}`}
        >
          {tok.text}
        </motion.span>
      ))}
    </div>
  );
}
