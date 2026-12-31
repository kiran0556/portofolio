import { useState } from 'react';
import { Github, MonitorPlay, MousePointerClick } from 'lucide-react';

export default function ProjectCard({
  project,
  isSelected,
  onSelect,
  onPreview,
}) {
  const [isHovered, setIsHovered] = useState(false);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(project.id);
    }
  };

  return (
    <article
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      aria-label={`Explore details for ${project.title}`}
      onClick={() => onSelect(project.id)}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        backgroundColor: isSelected ? '#FFFEFA' : project.surfaceBg,
        borderColor: isSelected
          ? '#F26B38'
          : isHovered
          ? project.accentColor
          : project.borderTint,
      }}
      className={`group relative h-full flex flex-col justify-between rounded-xl border p-4 sm:p-5 cursor-pointer select-none transition-all duration-200 ease-out overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orangebrand focus-visible:ring-offset-2 focus-visible:ring-offset-cream ${
        isSelected
          ? 'shadow-[0_16px_34px_-18px_rgba(242,107,56,0.4)] -translate-y-0.5'
          : 'shadow-[0_8px_22px_-16px_rgba(23,40,63,0.18)] hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(23,40,63,0.3)]'
      }`}
    >
      {/* Top animated brand bar */}
      <span
        aria-hidden="true"
        style={{ backgroundColor: isSelected ? '#F26B38' : project.accentColor }}
        className="absolute top-0 left-0 right-0 h-[3px] origin-left scale-x-75 group-hover:scale-x-100 transition-transform duration-300"
      />

      {/* Soft tinted expanding corner orb */}
      <span
        aria-hidden="true"
        style={{ backgroundColor: project.accentColor }}
        className="pointer-events-none absolute -bottom-10 -right-10 w-28 h-28 rounded-full opacity-[0.07] group-hover:opacity-[0.18] group-hover:scale-125 transition-all duration-500"
      />

      {/* Subtle hover sheen sweep */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/40 to-transparent"
      />

      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-start gap-3.5">
          {/* Custom Logo — shifts to tinted brand background color on hover */}
          <div
            style={{
              backgroundColor:
                isHovered || isSelected ? `${project.accentColor}22` : '#FFFFFF',
              borderColor:
                isHovered || isSelected ? project.accentColor : project.borderTint,
            }}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl border p-1.5 flex items-center justify-center shrink-0 overflow-hidden shadow-sm transition-all duration-300 group-hover:scale-105"
          >
            <img
              src={project.logo}
              alt={`${project.title} logo`}
              loading="eager"
              draggable="false"
              className="w-full h-full object-contain mix-blend-multiply"
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2 mb-0.5">
              <span
                style={{ color: project.accentColor }}
                className="font-mono text-[9.5px] uppercase tracking-[0.14em] font-semibold truncate"
              >
                {project.badge}
              </span>
              {isSelected && (
                <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.1em] px-1.5 py-0.5 bg-orangebrand text-softwhite font-semibold rounded">
                  Active
                </span>
              )}
            </div>

            <h3 className="font-display text-[15.5px] sm:text-[17px] font-semibold text-navy leading-snug group-hover:text-orangebrand transition-colors">
              {project.title}
            </h3>
          </div>
        </div>

        {/* Single-line description */}
        <p className="mt-3 text-[12.5px] sm:text-[13px] text-navy/75 leading-relaxed line-clamp-2">
          {project.shortDesc}
        </p>

        {/* Highlighted Hover / Tap Hint with border & background color */}
        <div
          style={{
            backgroundColor: isHovered || isSelected ? `${project.accentColor}16` : 'transparent',
            borderColor: isHovered || isSelected ? `${project.accentColor}55` : 'transparent',
            color: isHovered || isSelected ? project.accentColor : '#687382',
          }}
          className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-medium transition-all duration-200 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
        >
          <MousePointerClick className="w-3.5 h-3.5 shrink-0" />
          <span>Click anywhere on the card to explore this project.</span>
        </div>
      </div>

      {/* Action Buttons — propagation stopped so buttons never select the card */}
      <div className="relative z-10 mt-3.5 pt-3.5 border-t border-navy/10 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPreview(project);
          }}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-md bg-navy text-cream text-[11.5px] font-semibold hover:bg-orangebrand transition-colors"
        >
          <MonitorPlay className="w-3.5 h-3.5 shrink-0" />
          <span>Explore Live Demo</span>
        </button>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-md border border-navy/20 bg-softwhite/95 text-navy text-[11.5px] font-semibold hover:border-navy transition-colors"
        >
          <Github className="w-3.5 h-3.5 shrink-0" />
          <span>GitHub</span>
        </a>
      </div>
    </article>
  );
}
