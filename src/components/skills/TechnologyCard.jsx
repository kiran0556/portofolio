import { useState } from 'react';

export default function TechnologyCard({ tech, index = 0 }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(tech.logoUrl) && !imgFailed;

  const cornerStyle =
    index % 3 === 0
      ? 'rounded-tl-2xl rounded-br-2xl'
      : index % 3 === 1
      ? 'rounded-tr-2xl rounded-bl-2xl'
      : 'rounded-xl';

  return (
    <article
      style={{
        backgroundColor: tech.backgroundColor,
        borderColor: tech.borderColor,
      }}
      className={`group relative shrink-0 w-[166px] sm:w-[184px] h-[176px] sm:h-[190px] border p-4 sm:p-5 flex flex-col justify-between select-none overflow-hidden ${cornerStyle} shadow-[0_8px_22px_-16px_rgba(23,40,63,0.22)] hover:-translate-y-1.5 hover:shadow-[0_18px_32px_-16px_rgba(23,40,63,0.3)] transition-[transform,box-shadow] duration-200 ease-out`}
    >
      {/* Top crisp brand bar */}
      <span
        aria-hidden="true"
        style={{ backgroundColor: tech.brandColor }}
        className="absolute top-0 left-0 right-0 h-[3px]"
      />

      {/* Subtle corner accent */}
      <span
        aria-hidden="true"
        style={{ backgroundColor: tech.brandColor }}
        className="pointer-events-none absolute -bottom-7 -right-7 w-20 h-20 rounded-full opacity-[0.09] group-hover:opacity-[0.18] transition-opacity duration-300"
      />

      {/* Category micro-label */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          style={{ color: tech.brandColor }}
          className="font-mono text-[9.5px] uppercase tracking-[0.15em] font-semibold"
        >
          {tech.categoryLabel}
        </span>
        <span
          aria-hidden="true"
          style={{ backgroundColor: tech.brandColor }}
          className="w-1.5 h-1.5 rounded-full opacity-75"
        />
      </div>

      {/* Crisp centered logo */}
      <div className="relative z-10 flex items-center justify-center my-auto">
        <div
          style={{ borderColor: tech.borderColor }}
          className="w-14 h-14 sm:w-[68px] sm:h-[68px] bg-softwhite border rounded-xl flex items-center justify-center shadow-sm transition-transform duration-200 ease-out group-hover:scale-105"
        >
          {showImage ? (
            <img
              src={tech.logoUrl}
              alt={`${tech.name} logo`}
              loading="eager"
              draggable="false"
              onError={() => setImgFailed(true)}
              className="w-8 h-8 sm:w-9 sm:h-9 object-contain pointer-events-none"
            />
          ) : (
            <span
              style={{ color: tech.brandColor }}
              className="font-display font-bold text-base sm:text-lg tracking-tight"
            >
              {tech.fallbackCode}
            </span>
          )}
        </div>
      </div>

      {/* Crisp technology name */}
      <div className="relative z-10 text-center">
        <h3 className="font-display text-[14px] sm:text-[14.5px] font-semibold text-navy leading-snug line-clamp-1">
          {tech.name}
        </h3>
      </div>
    </article>
  );
}
