import { motion } from 'framer-motion';

const FLOATING_TECH = [
  { name: 'React', color: '#0284C7', pos: '-top-6 -left-3 sm:-left-10', size: 'text-xs sm:text-sm', y: [-8, 8, -8], duration: 11, delay: 0 },
  { name: 'Python', color: '#0D9488', pos: '-top-5 -right-1 sm:-right-8', size: 'text-xs sm:text-sm', y: [7, -9, 7], duration: 13, delay: 0.8 },
  { name: 'Node.js', color: '#16A34A', pos: 'top-[18%] -left-6 sm:-left-16', size: 'text-[11px] sm:text-xs', y: [-10, 8, -10], duration: 14, delay: 1.4 },
  { name: 'AI / ML', color: '#6366F1', pos: 'top-[20%] -right-6 sm:-right-14', size: 'text-[11px] sm:text-xs', y: [9, -9, 9], duration: 12, delay: 0.4 },
  { name: 'Git', color: '#F26B38', pos: 'top-[40%] -left-5 sm:-left-12', size: 'text-xs sm:text-sm', y: [-8, 9, -8], duration: 15, delay: 1.8 },
  { name: 'GitHub', color: '#475569', pos: 'top-[44%] -right-6 sm:-right-14', size: 'text-[11px] sm:text-xs', y: [8, -8, 8], duration: 13.5, delay: 2.2 },
  { name: 'MongoDB', color: '#15803D', pos: 'top-[64%] -left-5 sm:-left-16', size: 'text-[11px] sm:text-xs', y: [8, -10, 8], duration: 14.5, delay: 2.0 },
  { name: 'JavaScript', color: '#D97706', pos: 'top-[68%] -right-6 sm:-right-16', size: 'text-[11px] sm:text-xs', y: [-8, 10, -8], duration: 12.5, delay: 1.1 },
  { name: 'Express', color: '#64748B', pos: '-bottom-6 -left-1 sm:-left-10', size: 'text-[11px] sm:text-xs', y: [-7, 7, -7], duration: 13, delay: 1.7 },
  { name: 'SQL', color: '#E11D48', pos: '-bottom-5 -right-1 sm:-right-8', size: 'text-xs sm:text-sm', y: [6, -8, 6], duration: 11.5, delay: 2.6 },
];

export default function ProfileCardBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center z-0"
    >
      {/* Soft pastel aurora glows behind the card */}
      <motion.div
        animate={{ scale: [1, 1.14, 1], x: [-12, 16, -12], y: [-10, 12, -10] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-64 h-64 sm:w-80 sm:h-80 -top-10 -left-8 rounded-full bg-[#F26B38]/[0.20] blur-3xl"
      />
      <motion.div
        animate={{ scale: [1.06, 0.94, 1.06], x: [14, -14, 14], y: [10, -14, 10] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-64 h-64 sm:w-80 sm:h-80 -bottom-12 -right-8 rounded-full bg-[#14B8A6]/[0.20] blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.16, 0.28, 0.16] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-60 h-60 sm:w-72 sm:h-72 rounded-full bg-[#818CF8]/25 blur-3xl"
      />

      {/* Delicate slowly rotating orbit ring framing the card */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[350px] h-[350px] sm:w-[440px] sm:h-[440px] rounded-full border border-dashed border-navy/12"
      >
        <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#F26B38]/60 shadow-[0_0_10px_rgba(242,107,56,0.55)]" />
        <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#0D9488]/60 shadow-[0_0_10px_rgba(13,148,136,0.5)]" />
      </motion.div>

      {/* Subtle floating tech names (no border, no background, softly visible) */}
      <div className="relative w-full max-w-[300px] sm:max-w-[330px] h-[350px] sm:h-[380px]">
        {FLOATING_TECH.map((tech) => (
          <motion.span
            key={tech.name}
            initial={{ y: 0, opacity: 0.22 }}
            animate={{ y: tech.y, opacity: [0.16, 0.36, 0.16] }}
            transition={{
              duration: tech.duration,
              delay: tech.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ color: tech.color }}
            className={`absolute ${tech.pos} font-mono font-semibold select-none whitespace-nowrap ${tech.size}`}
          >
            {tech.name}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
