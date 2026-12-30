import React, { useEffect, useState } from 'react';
import { DemoItem } from '../data/demos';

interface PreviewModalProps {
  demo: DemoItem | null;
  onClose: () => void;
}

type ViewportSize = 'desktop' | 'tablet' | 'mobile';

const VIEWPORT_WIDTHS: Record<ViewportSize, string> = {
  desktop: '100%',
  tablet: '768px',
  mobile: '390px',
};

export const PreviewModal: React.FC<PreviewModalProps> = ({ demo, onClose }) => {
  const [viewport, setViewport] = useState<ViewportSize>('desktop');
  const [reloadKey, setReloadKey] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setViewport('desktop');
    setReloadKey((k) => k + 1);
    setCopied(false);
  }, [demo?.id]);

  useEffect(() => {
    if (!demo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [demo, onClose]);

  if (!demo) return null;

  const handleCopyShareLink = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?demo=${demo.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={demo.title}>
      <div className="modal-shell" onClick={(e) => e.stopPropagation()}>
        <header className="modal-toolbar">
          <div className="modal-title-group">
            <span className={`framework-pill pill-${demo.framework}`}>{demo.frameworkLabel}</span>
            <div>
              <h2>{demo.title}</h2>
              <p className="modal-subtitle">{demo.categoryLabel}</p>
            </div>
          </div>

          <div className="viewport-switcher" role="group" aria-label="Preview viewport width">
            {(['desktop', 'tablet', 'mobile'] as ViewportSize[]).map((size) => (
              <button
                key={size}
                type="button"
                className={`vp-btn ${viewport === size ? 'active' : ''}`}
                onClick={() => setViewport(size)}
              >
                {size.charAt(0).toUpperCase() + size.slice(1)}
              </button>
            ))}
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="toolbar-btn"
              onClick={() => setReloadKey((k) => k + 1)}
              title="Reset demo state"
            >
              ↻ Reset
            </button>
            <button type="button" className="toolbar-btn" onClick={handleCopyShareLink}>
              {copied ? '✓ Link Copied' : 'Share Link'}
            </button>
            <a
              className="toolbar-btn primary-link"
              href={demo.demoUrl}
              target="_blank"
              rel="noreferrer"
            >
              Fullscreen ↗
            </a>
            <button type="button" className="close-btn" onClick={onClose} aria-label="Close preview">
              ✕
            </button>
          </div>
        </header>

        <div className="modal-content-area">
          <div className="iframe-stage">
            <div
              className="iframe-frame-wrapper"
              style={{ width: VIEWPORT_WIDTHS[viewport] }}
            >
              <iframe
                key={`${demo.id}-${reloadKey}`}
                src={demo.demoUrl}
                title={demo.title}
                className="demo-iframe"
              />
            </div>
          </div>

          <aside className="modal-notes">
            <div className="notes-block">
              <h4>Engineering & UX Notes</h4>
              <p>{demo.uxNote}</p>
            </div>

            <div className="notes-block">
              <h4>What to Try</h4>
              <ul>
                {demo.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="notes-block">
              <h4>Stack Used</h4>
              <div className="card-tags">
                {demo.tags.map((tag) => (
                  <span key={tag} className="tag-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
