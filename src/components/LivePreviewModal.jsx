import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  ExternalLink,
  Globe,
  Loader2,
  Maximize2,
  Minimize2,
  Monitor,
  RotateCw,
  Smartphone,
  X,
} from 'lucide-react';

const LOAD_TIMEOUT_MS = 10000;

function normalizeUrl(raw) {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export default function LivePreviewModal({ project, onClose }) {
  const [activeUrl, setActiveUrl] = useState('');
  const [inputUrl, setInputUrl] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [previewDevice, setPreviewDevice] = useState('desktop'); // 'desktop' | 'mobile'

  useEffect(() => {
    if (!project) return;
    const initial = normalizeUrl(project.liveUrl);
    setActiveUrl(initial);
    setInputUrl(initial);
    setIsFullscreen(false);
    setHasError(false);
    setIsLoading(Boolean(initial));
    setPreviewDevice('desktop');
    setReloadKey((k) => k + 1);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  useEffect(() => {
    if (!project || !activeUrl || !isLoading) return;
    const timer = window.setTimeout(() => {
      setIsLoading(false);
      setHasError(true);
    }, LOAD_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [project, activeUrl, isLoading, reloadKey]);

  const handleLoadUrl = (e) => {
    e.preventDefault();
    const cleaned = normalizeUrl(inputUrl);
    if (!cleaned) return;
    setActiveUrl(cleaned);
    setHasError(false);
    setIsLoading(true);
    setReloadKey((k) => k + 1);
  };

  const handleRefresh = () => {
    if (!activeUrl) return;
    setHasError(false);
    setIsLoading(true);
    setReloadKey((k) => k + 1);
  };

  if (!project || typeof document === 'undefined') return null;

  /**
   * Rendered through a portal directly onto document.body with ZERO CSS transforms
   * and ZERO backdrop-filter blur on the overlay. This eliminates Chromium's nested
   * iframe compositor scaling/clipping bug on mobile viewports (e.g. 360x800).
   */
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Live preview of ${project.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={
        isFullscreen
          ? undefined
          : {
              paddingTop: 'max(0px, env(safe-area-inset-top))',
              paddingBottom: 'max(0px, env(safe-area-inset-bottom))',
              paddingLeft: 'max(0px, env(safe-area-inset-left))',
              paddingRight: 'max(0px, env(safe-area-inset-right))',
            }
      }
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-navy-deep/90 overflow-hidden ${
        isFullscreen ? 'p-0' : 'p-0 sm:p-5'
      }`}
    >
      <div
        className={`min-w-0 flex flex-col bg-softwhite overflow-hidden shadow-2xl border-0 sm:border border-navy/25 ${
          isFullscreen
            ? 'w-full h-[100dvh]'
            : 'w-full h-[100dvh] max-h-[100dvh] sm:w-full sm:max-w-6xl sm:h-[88dvh]'
        }`}
      >
        {/* Browser Header */}
        <div className="bg-navy text-cream px-3 sm:px-5 py-2.5 sm:py-3 flex items-center justify-between gap-2 border-b border-cream/10 shrink-0">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <span className="w-2.5 h-2.5 bg-orangebrand shrink-0" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <div className="font-display text-xs sm:text-sm font-semibold text-cream truncate">
                {project.title}
              </div>
              <div className="hidden sm:block text-[10px] font-mono text-cream/55 truncate">
                {activeUrl || project.displayUrl}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {activeUrl && (
              <>
                {/* True viewport width switcher (Desktop / 390px Mobile) on tablet & desktop */}
                <div className="hidden sm:flex items-center bg-cream/10 p-0.5">
                  <button
                    type="button"
                    onClick={() => setPreviewDevice('desktop')}
                    title="Desktop viewport (100%)"
                    aria-label="Desktop viewport"
                    aria-pressed={previewDevice === 'desktop'}
                    className={`inline-flex items-center justify-center w-7 h-7 transition-colors ${
                      previewDevice === 'desktop'
                        ? 'bg-orangebrand text-softwhite'
                        : 'text-cream/75 hover:text-cream'
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewDevice('mobile')}
                    title="Mobile viewport (390px)"
                    aria-label="Mobile viewport"
                    aria-pressed={previewDevice === 'mobile'}
                    className={`inline-flex items-center justify-center w-7 h-7 transition-colors ${
                      previewDevice === 'mobile'
                        ? 'bg-orangebrand text-softwhite'
                        : 'text-cream/75 hover:text-cream'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleRefresh}
                  title="Reload preview"
                  aria-label="Reload preview"
                  className="inline-flex items-center justify-center w-8 h-8 bg-cream/10 hover:bg-cream/20 text-cream transition-colors"
                >
                  <RotateCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                </button>

                <a
                  href={activeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open in New Tab"
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-orangebrand text-softwhite text-[11px] sm:text-xs font-semibold hover:bg-cream hover:text-navy transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">Open in New Tab</span>
                  <span className="sm:hidden">Open</span>
                </a>
              </>
            )}

            <button
              type="button"
              onClick={() => setIsFullscreen((f) => !f)}
              title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              className="hidden sm:inline-flex items-center justify-center w-8 h-8 bg-cream/10 hover:bg-cream/20 text-cream transition-colors"
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              title="Close preview (Esc)"
              aria-label="Close preview"
              className="inline-flex items-center justify-center w-8 h-8 bg-cream/10 hover:bg-orangebrand text-cream transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Viewport Container — no CSS transform, true native responsive dimensions */}
        <div
          className={`relative flex-1 min-w-0 min-h-0 w-full flex justify-center overflow-hidden ${
            previewDevice === 'mobile' ? 'sm:bg-cream-deep sm:py-4' : 'bg-white'
          }`}
        >
          {activeUrl && !hasError && (
            <>
              {isLoading && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-cream text-navy px-6 text-center">
                  <Loader2 className="w-7 h-7 text-orangebrand animate-spin mb-3" />
                  <p className="font-display text-lg font-semibold">Loading live project…</p>
                  <p className="mt-1 font-mono text-xs text-slatebrand break-all max-w-md">
                    {activeUrl}
                  </p>
                </div>
              )}

              <iframe
                key={`${project.id}-${reloadKey}`}
                src={activeUrl}
                title={`${project.title} live preview`}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                allow="geolocation; clipboard-write; fullscreen"
                onLoad={() => setIsLoading(false)}
                onError={() => {
                  setIsLoading(false);
                  setHasError(true);
                }}
                style={{
                  border: 0,
                  display: 'block',
                  height: '100%',
                }}
                className={
                  previewDevice === 'mobile'
                    ? 'w-full sm:w-[390px] sm:max-w-full bg-white sm:border sm:border-navy/20 sm:shadow-xl'
                    : 'w-full bg-white'
                }
              />
            </>
          )}

          {activeUrl && hasError && (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 sm:p-10 text-center bg-cream-grid">
              <div className="w-12 h-12 bg-orangebrand-tint border border-orangebrand/35 text-orangebrand flex items-center justify-center mb-5">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h4 className="font-display text-2xl font-semibold text-navy">
                Embedding is blocked by the site
              </h4>
              <p className="mt-2.5 text-sm text-slatebrand max-w-md leading-relaxed">
                Some deployed sites restrict iframe embedding via security headers (
                <code className="font-mono text-xs bg-cream-deep px-1.5 py-0.5">
                  X-Frame-Options
                </code>{' '}
                or CSP). Open the project directly in a new browser tab to explore it.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={activeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-orangebrand text-softwhite text-sm font-semibold hover:bg-navy transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open Project in New Tab</span>
                </a>
                <button
                  type="button"
                  onClick={handleRefresh}
                  className="inline-flex items-center gap-2 px-4 py-3 border border-navy/20 bg-softwhite text-navy text-sm font-semibold hover:border-navy transition-colors"
                >
                  <RotateCw className="w-4 h-4" />
                  <span>Retry</span>
                </button>
              </div>
            </div>
          )}

          {!activeUrl && (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 sm:p-10 text-center bg-cream-grid overflow-y-auto">
              <div className="w-12 h-12 bg-softwhite border border-navy/15 text-orangebrand flex items-center justify-center mb-5">
                <Globe className="w-6 h-6" />
              </div>
              <h4 className="font-display text-2xl font-semibold text-navy">
                Add the live deployment URL
              </h4>
              <p className="mt-2.5 text-sm text-slatebrand max-w-lg leading-relaxed">
                Paste the deployed URL below to preview{' '}
                <span className="font-semibold text-navy">{project.title}</span> inside the
                browser frame.
              </p>

              <form
                onSubmit={handleLoadUrl}
                className="mt-6 w-full max-w-md flex flex-col sm:flex-row gap-2"
              >
                <input
                  type="url"
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  placeholder="https://your-project.vercel.app"
                  aria-label="Live deployment URL"
                  className="flex-1 px-3.5 py-2.5 border border-navy/20 bg-softwhite text-sm text-navy placeholder:text-slatebrand/60 focus:border-orangebrand focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-orangebrand text-softwhite text-sm font-semibold hover:bg-navy transition-colors shrink-0"
                >
                  Load Preview
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
