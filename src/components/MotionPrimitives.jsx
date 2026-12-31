import { motion } from 'framer-motion';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Animates immediately on mount instead of whileInView so content inside
 * routed/tabbed viewport containers is always guaranteed to be visible.
 */
export function Reveal({ children, delay = 0, y = 16, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: Math.min(delay, 0.35), ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  number,
  eyebrow,
  title,
  accent,
  subtitle,
  light = false,
  align = 'left',
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <Reveal className={`max-w-2xl ${alignClass}`}>
      <div
        className={`inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] mb-3 ${
          light ? 'text-cream/65' : 'text-slatebrand'
        }`}
      >
        <span
          aria-hidden="true"
          className={`w-6 h-[2px] ${light ? 'bg-orangebrand' : 'bg-orangebrand'}`}
        />
        <span>{eyebrow}</span>
      </div>

      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-[1.1] tracking-tight ${
          light ? 'text-cream' : 'text-navy'
        }`}
      >
        {title}{' '}
        {accent && (
          <span className="font-editorial italic font-medium text-orangebrand">
            {accent}
          </span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-3 text-[15px] leading-relaxed ${
            light ? 'text-cream/72' : 'text-slatebrand'
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
