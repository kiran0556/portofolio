import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, Calendar, Cloud, ExternalLink, MapPin, Users } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { EASE_EDITORIAL, SectionHeader } from './MotionPrimitives';
import CertificateModal from './certifications/CertificateModal';

const TYPE_STYLES = {
  Internship: {
    accent: '#F26B38',
    bg: '#FDF2EC',
    border: '#F5CEBC',
    icon: Briefcase,
  },
  Mentorship: {
    accent: '#167D83',
    bg: '#EBF6F6',
    border: '#BCE0E0',
    icon: Users,
  },
  'Virtual Internship': {
    accent: '#5B50D6',
    bg: '#F2F1FD',
    border: '#CBC7F7',
    icon: Cloud,
  },
};

export default function Experience() {
  const [selectedCert, setSelectedCert] = useState(null);

  const openExperienceCert = (exp, style) => {
    setSelectedCert({
      id: exp.id,
      shortName: exp.organization,
      title: exp.certificateTitle || `${exp.organization} — Completion Certificate`,
      issuer: exp.organization,
      category: exp.type,
      date: exp.duration,
      brandColor: style.accent,
      bgColor: style.bg,
      borderColor: style.border,
      logoUrl: null,
      fallbackCode: exp.organization.slice(0, 2).toUpperCase(),
      fileUrl: exp.certificateFileUrl,
      fileType: 'pdf',
      credentialUrl: exp.credentialUrl || '',
    });
  };

  return (
    <section id="experience" className="flex-1 w-full py-6 sm:py-9 bg-transparent overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-7">
          <SectionHeader
            number="04"
            eyebrow="Experience / Journey"
            title="Internships, mentoring &"
            accent="practical roles."
          />
        </div>

        <div className="relative">
          {/* Continuously smoothly moving vertical gradient timeline */}
          <div
            aria-hidden="true"
            className="absolute left-[15px] md:left-[198px] top-2 bottom-2 w-[3px] rounded-full overflow-hidden bg-navy/12"
          >
            <motion.div
              animate={{ y: ['-100%', '200%'] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
              className="w-full h-1/2 bg-gradient-to-b from-transparent via-orangebrand to-transparent"
            />
          </div>

          <div className="space-y-5 sm:space-y-6">
            {EXPERIENCES.map((exp, idx) => {
              const style = TYPE_STYLES[exp.type] || TYPE_STYLES.Internship;
              const Icon = style.icon;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.34, delay: idx * 0.08, ease: EASE_EDITORIAL }}
                  className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-3 md:gap-10 relative"
                >
                  {/* Left Date & Role Type Rail */}
                  <div className="pl-10 md:pl-0 md:text-right md:pr-6 pt-1">
                    <div className="inline-flex md:justify-end items-center gap-1.5 font-mono text-xs font-semibold text-navy">
                      <Calendar className="w-3.5 h-3.5 md:order-2" style={{ color: style.accent }} />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="mt-1 flex md:justify-end items-center gap-1 text-xs text-slatebrand">
                      <MapPin className="w-3.5 h-3.5 md:order-2" />
                      <span>{exp.location}</span>
                    </div>
                    <span
                      style={{
                        backgroundColor: `${style.accent}18`,
                        color: style.accent,
                        borderColor: `${style.accent}55`,
                      }}
                      className="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono text-[10px] uppercase tracking-wider font-semibold border"
                    >
                      <Icon className="w-3 h-3" />
                      {exp.type}
                    </span>
                  </div>

                  {/* Pulsing Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[9px] md:left-[192px] top-3 z-20 flex items-center justify-center"
                  >
                    <motion.span
                      animate={{ scale: [1, 1.9, 1], opacity: [0.45, 0, 0.45] }}
                      transition={{
                        duration: 2.5,
                        delay: idx * 0.4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      style={{ backgroundColor: style.accent }}
                      className="absolute w-6 h-6 rounded-full"
                    />
                    <span
                      style={{ backgroundColor: style.accent }}
                      className="relative w-3.5 h-3.5 rounded-full border-2 border-cream shadow-sm"
                    />
                  </span>

                  {/* Pretty Colored Experience Card */}
                  <motion.article
                    whileHover={{ y: -3 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    style={{
                      backgroundColor: style.bg,
                      borderColor: style.border,
                    }}
                    className="group relative ml-10 md:ml-0 rounded-2xl border p-5 sm:p-6 overflow-hidden shadow-[0_10px_26px_-18px_rgba(23,40,63,0.2)] hover:shadow-[0_18px_36px_-18px_rgba(23,40,63,0.28)] transition-shadow"
                  >
                    {/* Top brand accent line */}
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: style.accent }}
                      className="absolute top-0 left-0 right-0 h-[3px] origin-left scale-x-75 group-hover:scale-x-100 transition-transform duration-300"
                    />

                    {/* Subtle sheen sweep */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    />

                    <div className="relative z-10 flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div
                          style={{
                            backgroundColor: `${style.accent}1A`,
                            color: style.accent,
                            borderColor: `${style.accent}44`,
                          }}
                          className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display text-lg sm:text-xl font-semibold text-navy leading-snug">
                            {exp.role}
                          </h3>
                          <p className="text-sm font-semibold mt-0.5" style={{ color: style.accent }}>
                            {exp.organization}
                            <span className="text-slatebrand font-normal">
                              {' '}
                              &nbsp;•&nbsp; {exp.domain}
                            </span>
                          </p>
                        </div>
                      </div>

                      {exp.certificateFileUrl && (
                        <button
                          type="button"
                          onClick={() => openExperienceCert(exp, style)}
                          style={{
                            backgroundColor: style.accent,
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-white text-xs font-semibold hover:brightness-95 transition-all shadow-sm shrink-0"
                        >
                          <Award className="w-3.5 h-3.5" />
                          <span>View Certificate</span>
                          <ExternalLink className="w-3 h-3 opacity-85" />
                        </button>
                      )}
                    </div>

                    <ul className="relative z-10 mt-4 space-y-1.5 text-[13.5px] sm:text-sm text-navy/85 leading-relaxed list-disc pl-5">
                      {exp.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>

                    <div className="relative z-10 mt-4 pt-3.5 border-t border-navy/10 flex flex-wrap gap-1.5">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          style={{ borderColor: style.border }}
                          className="px-2.5 py-0.5 rounded-md font-mono text-[11px] bg-softwhite text-navy border"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Shared Responsive Certificate Viewer Modal */}
      <CertificateModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
    </section>
  );
}
