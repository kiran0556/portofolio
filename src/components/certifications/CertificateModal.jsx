import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Award, BadgeCheck, Download, ExternalLink, X } from 'lucide-react';

export default function CertificateModal({ cert, onClose }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const [activeSubIndex, setActiveSubIndex] = useState(0);

  useEffect(() => {
    setLogoFailed(false);
    setActiveSubIndex(0);
  }, [cert]);

  useEffect(() => {
    if (!cert) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [cert, onClose]);

  if (!cert || typeof document === 'undefined') return null;

  const hasCollection = Array.isArray(cert.items) && cert.items.length > 0;
  const activeItem = hasCollection ? cert.items[activeSubIndex] || cert.items[0] : cert;

  const showLogo = Boolean(cert.logoUrl) && !logoFailed;
  const isPdf = activeItem.fileType === 'pdf';
  const fileUrl = activeItem.fileUrl;
  const credentialUrl = activeItem.credentialUrl;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Certificate: ${activeItem.title}`}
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
      <div
        style={{ borderColor: cert.brandColor }}
        className="w-full max-w-4xl h-full max-h-[calc(100dvh-24px)] sm:h-[88dvh] min-w-0 flex flex-col bg-softwhite rounded-xl sm:rounded-2xl border-2 overflow-hidden shadow-2xl"
      >
        {/* Header — always visible & non-wrapping close control */}
        <div className="relative bg-navy text-cream px-3 sm:px-6 py-3 flex items-center justify-between gap-2.5 shrink-0 min-w-0">
          <span
            aria-hidden="true"
            style={{ backgroundColor: cert.brandColor }}
            className="absolute top-0 left-0 right-0 h-[4px]"
          />

          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white p-1.5 flex items-center justify-center shrink-0">
              {showLogo ? (
                <img
                  src={cert.logoUrl}
                  alt={`${cert.shortName} logo`}
                  onError={() => setLogoFailed(true)}
                  className="w-full h-full object-contain"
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
            <div className="min-w-0 flex-1">
              <div className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.14em] text-orangebrand font-semibold truncate">
                {cert.issuer}
                {activeItem.date ? ` · ${activeItem.date}` : ''}
              </div>
              <h3 className="font-display text-xs sm:text-base font-semibold text-cream truncate">
                {activeItem.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {fileUrl && (
              <a
                href={fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open certificate in new tab"
                className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-md bg-orangebrand text-softwhite text-[11px] sm:text-xs font-semibold hover:bg-cream hover:text-navy transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">Open PDF</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-cream/10 hover:bg-orangebrand text-cream transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Multi-Certificate Switcher Strip */}
        {hasCollection && (
          <div className="bg-cream border-b border-navy/10 px-3 sm:px-5 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0 min-w-0">
            {cert.items.map((item, idx) => {
              const isActive = idx === activeSubIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSubIndex(idx)}
                  style={{
                    backgroundColor: isActive ? cert.brandColor : '#FFFEFA',
                    borderColor: isActive ? cert.brandColor : cert.borderColor,
                    color: isActive ? '#FFFFFF' : '#17283F',
                  }}
                  className="shrink-0 inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border text-[11px] sm:text-xs font-semibold transition-colors"
                >
                  <BadgeCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.shortTitle}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Viewer Body — full responsive fit with clean internal scrolling */}
        <div
          style={{ backgroundColor: cert.bgColor }}
          className="relative flex-1 min-w-0 min-h-0 w-full p-2.5 sm:p-5 overflow-y-auto overflow-x-hidden flex flex-col"
        >
          {fileUrl && isPdf ? (
            <>
              {/* Desktop / Tablet: native PDF viewer fitted cleanly to width */}
              <iframe
                key={fileUrl}
                src={`${fileUrl}#view=FitH&navpanes=0`}
                title={activeItem.title}
                className="hidden sm:block w-full flex-1 min-h-[60dvh] rounded-lg border border-navy/15 bg-white shadow-sm"
              />

              {/* Mobile: avoid Chrome's broken cropped PDF-inside-iframe plugin */}
              <div className="sm:hidden flex-1 flex flex-col items-center justify-center rounded-xl border border-navy/15 bg-softwhite p-6 text-center shadow-sm my-auto">
                <div
                  style={{ backgroundColor: `${cert.brandColor}1A`, color: cert.brandColor }}
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 p-3"
                >
                  {showLogo ? (
                    <img
                      src={cert.logoUrl}
                      alt={`${cert.shortName} logo`}
                      onError={() => setLogoFailed(true)}
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  ) : (
                    <Award className="w-8 h-8" />
                  )}
                </div>

                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-orangebrand font-semibold">
                  PDF Certificate
                </div>
                <h4 className="mt-1.5 font-display text-lg font-semibold text-navy leading-snug">
                  {activeItem.title}
                </h4>
                <p className="mt-1 text-xs text-slatebrand">
                  Issued by {cert.issuer}
                  {activeItem.date ? ` · ${activeItem.date}` : ''}
                </p>

                <div className="mt-6 w-full max-w-xs flex flex-col gap-2.5">
                  <a
                    href={fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ backgroundColor: cert.brandColor }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-white text-xs font-semibold shadow-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open Full Certificate (PDF)</span>
                  </a>
                  <a
                    href={fileUrl}
                    download
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-navy/20 bg-cream text-navy text-xs font-semibold"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            </>
          ) : fileUrl ? (
            <div className="w-full h-full flex items-center justify-center">
              <img
                src={fileUrl}
                alt={activeItem.title}
                className="w-full max-w-full h-auto max-h-full rounded-lg border border-navy/15 bg-white shadow-md object-contain block"
              />
            </div>
          ) : (
            <div className="m-auto text-center p-6 sm:p-8 bg-softwhite rounded-xl border border-navy/15">
              <Award className="w-10 h-10 mx-auto mb-3 text-orangebrand" />
              <div className="font-display text-base sm:text-lg font-semibold text-navy">
                {activeItem.title}
              </div>
            </div>
          )}
        </div>

        {/* Compact Footer */}
        <div className="bg-softwhite border-t border-navy/10 px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 shrink-0 min-w-0">
          <span className="text-[10.5px] sm:text-[11px] font-mono text-slatebrand truncate">
            {hasCollection
              ? `${activeSubIndex + 1} of ${cert.items.length} MongoDB badges`
              : `Issued by ${cert.issuer}`}
          </span>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {credentialUrl && (
              <a
                href={credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: cert.brandColor }}
                className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold hover:underline"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Verify</span>
              </a>
            )}
            {fileUrl && (
              <a
                href={fileUrl}
                download
                className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-navy hover:text-orangebrand transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
