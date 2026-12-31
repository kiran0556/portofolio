import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const RESUME_PDF_URL = './N_KIRAN_KUMAR_RESUME.pdf';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resume preview"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        paddingTop: 'max(12px, env(safe-area-inset-top))',
        paddingBottom: 'max(12px, env(safe-area-inset-bottom))',
        paddingLeft: 'max(12px, env(safe-area-inset-left))',
        paddingRight: 'max(12px, env(safe-area-inset-right))',
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-deep/88 overflow-hidden"
    >
      <div className="w-full max-w-4xl h-full max-h-[calc(100dvh-24px)] sm:h-[88dvh] min-w-0 flex flex-col bg-softwhite shadow-2xl border-2 border-orangebrand/70 rounded-xl sm:rounded-2xl overflow-hidden">
        {/* Header Toolbar */}
        <div className="bg-navy text-cream px-3.5 sm:px-6 py-3 flex items-center justify-between gap-2.5 shrink-0 min-w-0">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <span className="w-9 h-9 rounded-lg bg-orangebrand/15 text-orangebrand flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-sm sm:text-base font-semibold leading-tight truncate">
                {PERSONAL_INFO.name} — Resume
              </h3>
              <p className="hidden sm:block text-[10.5px] font-mono text-cream/60 truncate">
                N_KIRAN_KUMAR_RESUME.pdf
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={RESUME_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md bg-orangebrand text-softwhite text-[11px] sm:text-xs font-semibold hover:bg-cream hover:text-navy transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Open PDF</span>
            </a>

            <a
              href={RESUME_PDF_URL}
              download="N_KIRAN_KUMAR_RESUME.pdf"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md bg-cream/10 hover:bg-cream/20 text-cream text-[11px] sm:text-xs font-semibold transition-colors"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Download</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-cream/10 hover:bg-orangebrand text-cream transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Viewer Body */}
        <div className="relative flex-1 min-w-0 min-h-0 w-full p-3 sm:p-5 bg-cream flex flex-col overflow-hidden">
          {/* Desktop / Tablet: native PDF viewer fitted cleanly to width */}
          <iframe
            src={`${RESUME_PDF_URL}#view=FitH&navpanes=0`}
            title={`${PERSONAL_INFO.name} Resume`}
            className="hidden sm:block w-full flex-1 rounded-lg border border-navy/15 bg-white shadow-sm"
          />

          {/* Mobile: crisp direct open/download card (avoids broken mobile PDF iframe plugin) */}
          <div className="sm:hidden flex-1 flex flex-col items-center justify-center rounded-xl border border-navy/15 bg-softwhite p-6 text-center shadow-sm">
            <div className="w-16 h-16 rounded-2xl bg-orangebrand-tint text-orangebrand flex items-center justify-center mb-4">
              <FileText className="w-8 h-8" />
            </div>

            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-orangebrand font-semibold">
              Latest Resume · PDF
            </div>
            <h4 className="mt-1.5 font-display text-xl font-semibold text-navy">
              {PERSONAL_INFO.name}
            </h4>
            <p className="mt-1 text-xs text-slatebrand">
              Open in full screen for crisp reading &amp; pinch-to-zoom.
            </p>

            <div className="mt-6 w-full max-w-xs flex flex-col gap-2.5">
              <a
                href={RESUME_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-orangebrand text-softwhite text-xs font-semibold shadow-sm"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open Full Resume (PDF)</span>
              </a>
              <a
                href={RESUME_PDF_URL}
                download="N_KIRAN_KUMAR_RESUME.pdf"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-navy/20 bg-cream text-navy text-xs font-semibold"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
