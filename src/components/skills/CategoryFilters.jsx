import { motion } from 'framer-motion';

export default function CategoryFilters({
  categories,
  activeCategory,
  onSelect,
  counts,
}) {
  return (
    <div
      role="tablist"
      aria-label="Filter technologies by category"
      className="flex flex-wrap items-center gap-2"
    >
      {categories.map((cat) => {
        const isActive = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(cat.id)}
            className={`relative shrink-0 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider font-medium border transition-colors ${
              isActive
                ? 'text-softwhite border-navy'
                : 'text-navy border-navy/15 bg-softwhite hover:border-orangebrand hover:text-orangebrand'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="skills-cat-active-bg"
                transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                className="absolute inset-0 bg-navy -z-0"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <span>{cat.label}</span>
              <span
                className={`text-[10px] ${
                  isActive ? 'text-orangebrand' : 'text-slatebrand'
                }`}
              >
                {counts[cat.id] ?? 0}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
