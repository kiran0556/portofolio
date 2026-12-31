import { motion } from 'framer-motion';

const DEV_TOKENS = [
  { text: '</>', x: '3%', y: '14%', size: 'text-sm', duration: 12, delay: 0 },
  { text: '{ }', x: '92%', y: '16%', size: 'text-base', duration: 14, delay: 1.1 },
  { text: 'const', x: '16%', y: '84%', size: 'text-[11px]', duration: 15, delay: 0.7 },
  { text: '=>', x: '86%', y: '80%', size: 'text-sm', duration: 11, delay: 2.0 },
  { text: 'API', x: '50%', y: '7%', size: 'text-[11px]', duration: 13, delay: 0.9 },
  { text: 'git', x: '5%', y: '54%', size: 'text-[11px]', duration: 16, delay: 1.5 },
  { text: '01', x: '94%', y: '48%', size: 'text-xs', duration: 12, delay: 0.4 },
  { text: '[]', x: '54%', y: '91%', size: 'text-sm', duration: 14, delay: 2.3 },
  { text: 'async', x: '32%', y: '12%', size: 'text-[10px]', duration: 17, delay: 1.8 },
  { text: '()', x: '72%', y: '88%', size: 'text-xs', duration: 13, delay: 0.5 },
];

export default function DevAmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Ambient soft washes */}
      <motion.div
        animate={{ x: [0, 32, 0], y: [0, -22, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-28 -left-28 w-96 h-96 rounded-full bg-orangebrand/[0.06] blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -28, 0], y: [0, 26, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-32 -right-32 w-[26rem] h-[26rem] rounded-full bg-navy/[0.05] blur-3xl"
      />

      {/* Floating subtle software-development syntax tokens */}
      {DEV_TOKENS.map((tok, i) => (
        <motion.span
          key={tok.text + i}
          initial={{ y: 0, opacity: 0.08 }}
          animate={{ y: [-12, 12, -12], opacity: [0.06, 0.16, 0.06] }}
          transition={{
            duration: tok.duration,
            delay: tok.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ left: tok.x, top: tok.y }}
          className={`absolute font-mono font-semibold text-navy/45 select-none ${tok.size}`}
        >
          {tok.text}
        </motion.span>
      ))}
    </div>
  );
}
