import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolioData';
import { EASE_EDITORIAL, SectionHeader } from './MotionPrimitives';
import CertificateModal from './certifications/CertificateModal';

function CertRowCard({ cert, onOpen, index }) {
  const [hovered, setHovered] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const showLogo = Boolean(cert.logoUrl) && !logoFailed;
  const isGitHubCard = cert.id === 'github-foundations';
  const isDark = isGitHubCard && !hovered;

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.28, delay: index * 0.05, ease: EASE_EDITORIAL }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.99 }}
      onClick={() => onOpen(cert)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      style={{
        backgroundColor: isDark ? '#181717' : cert.bgColor,
        borderColor: isDark ? '#30363D' : hovered ? cert.brandColor : cert.borderColor,
      }}
      className="group relative w-full px-4 py-3.5 rounded-xl border flex items-center justify-between gap-3.5 text-left overflow-hidden shadow-[0_6px_18px_-14px_rgba(23,40,63,0.18)] hover:shadow-[0_14px_28px_-16px_rgba(23,40,63,0.28)] transition-[background-color,border-color,box-shadow] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orangebrand"
    >
      {/* Left accent bar */}
      <span
        aria-hidden="true"
        style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.28)' : cert.brandColor }}
        className="absolute top-0 bottom-0 left-0 w-[4px] transition-colors duration-300"
      />

      {/* Subtle sheen sweep */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/40 to-transparent"
      />

      {/* Logo + Clear Full Certificate Name */}
      <div className="relative z-10 flex items-center gap-3.5 min-w-0 pl-1">
        <div
          style={{
            borderColor: isDark
              ? 'rgba(255,255,255,0.2)'
              : hovered
              ? cert.brandColor
              : cert.borderColor,
            backgroundColor: isDark
              ? '#FFFFFF'
              : hovered
              ? `${cert.brandColor}1F`
              : '#FFFFFF',
          }}
          className="w-11 h-11 rounded-lg border p-2 flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-105"
        >
          {showLogo ? (
            <img
              src={cert.logoUrl}
              alt={`${cert.shortName} logo`}
              onError={() => setLogoFailed(true)}
              className="w-full h-full object-contain mix-blend-multiply"
            />
          ) : (
            <span
              style={{ color: cert.brandColor }}
              className="font-display font-bold text-xs"
            >
              {cert.fallbackCode}
            </span>
          )}
        </div>

        <div className="min-w-0">
          <div
            className={`font-display text-[14.5px] sm:text-[15.5px] font-semibold leading-snug transition-colors duration-300 ${
              isDark ? 'text-white' : 'text-navy'
            }`}
          >
            {cert.title}
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-2">
            <span
              className={`text-[11.5px] transition-colors duration-300 ${
                isDark ? 'text-white/70' : 'text-slatebrand'
              }`}
            >
              {cert.issuer}
            </span>
            <span
              style={{
                backgroundColor: hovered ? `${cert.brandColor}1A` : 'transparent',
                borderColor: hovered ? `${cert.brandColor}55` : 'transparent',
                color: isDark ? 'rgba(255,255,255,0.7)' : hovered ? cert.brandColor : '#687382',
              }}
              className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full border text-[10px] font-semibold transition-all duration-200 opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
            >
              <span>View Certificate</span>
              <ArrowUpRight className="w-2.5 h-2.5" />
            </span>
          </div>
        </div>
      </div>

      {/* Right arrow indicator */}
      <span
        style={{
          color: isDark ? 'rgba(255,255,255,0.8)' : hovered ? cert.brandColor : '#687382',
          backgroundColor: hovered ? `${cert.brandColor}15` : 'transparent',
        }}
        className="relative z-10 w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300"
      >
        <ArrowUpRight className="w-4 h-4" />
      </span>
    </motion.button>
  );
}

export default function CertificationsAchievements() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section
      id="certifications"
      className="w-full pt-5 sm:pt-6 pb-8 bg-transparent border-b border-navy/12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-5">
          <SectionHeader
            number="05"
            eyebrow="Credentials & Honors"
            title="Certifications &"
            accent="achievements."
          />
        </div>

        {/* Side-by-side single row: Certificates (Left) | Achievements (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT: 4 Real Certificates */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-navy font-semibold mb-3">
              <Award className="w-4 h-4 text-orangebrand" />
              <span>Certifications ({CERTIFICATIONS.length})</span>
            </div>

            <div className="flex flex-col gap-3 flex-1 justify-between">
              {CERTIFICATIONS.map((cert, idx) => (
                <CertRowCard
                  key={cert.id}
                  cert={cert}
                  onOpen={setSelectedCert}
                  index={idx}
                />
              ))}
            </div>
          </div>

          {/* RIGHT: Achievements */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-navy font-semibold mb-3">
              <Trophy className="w-4 h-4 text-orangebrand" />
              <span>Achievements ({ACHIEVEMENTS.length})</span>
            </div>

            <div className="flex-1 bg-navy text-cream rounded-xl p-5 sm:p-6 shadow-editorial flex flex-col justify-between relative overflow-hidden">
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[3px] bg-orangebrand"
              />

              <div className="divide-y divide-cream/12 flex-1 flex flex-col justify-between">
                {ACHIEVEMENTS.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.28, delay: idx * 0.05, ease: EASE_EDITORIAL }}
                    className="py-3.5 first:pt-1 last:pb-1 flex items-center gap-4"
                  >
                    <span
                      className={`font-display text-2xl sm:text-3xl font-semibold leading-none w-16 shrink-0 ${
                        idx === 0 || idx === 1 ? 'text-orangebrand' : 'text-cream'
                      }`}
                    >
                      {item.metric}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-[14.5px] font-semibold text-cream leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-cream/65 mt-0.5 leading-snug">
                        {item.detail}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Real Certificate PDF / Image Viewer Modal */}
      <CertificateModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
    </section>
  );
}
