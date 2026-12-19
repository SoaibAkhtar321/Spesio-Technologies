'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ExternalLink, Monitor, RotateCw, Smartphone, Image as ImageIcon } from 'lucide-react';

interface LiveWebsitePreviewProps {
  url: string;
  title: string;
  fallbackImage?: string;
  fallbackAlt?: string;
  note?: string;
}

export function LiveWebsitePreview({
  url,
  title,
  fallbackImage,
  fallbackAlt,
  note,
}: LiveWebsitePreviewProps) {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [mode, setMode] = useState<'live' | 'static'>('live');
  const [reloadKey, setReloadKey] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const displayHost = url.replace(/^https?:\/\//, '').replace(/\/$/, '');

  const handleRefresh = () => {
    setMode('live');
    setLoaded(false);
    setReloadKey((k) => k + 1);
  };

  return (
    <div className="liveprev" aria-label={`Live website preview of ${title}`}>
      <div className="liveprev__toolbar">
        <div className="liveprev__controls" role="group" aria-label="Preview view controls">
          <div className="liveprev__seg" role="tablist" aria-label="Viewport size">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'live' && viewport === 'desktop'}
              className={`liveprev__btn${mode === 'live' && viewport === 'desktop' ? ' is-active' : ''}`}
              onClick={() => {
                setMode('live');
                setViewport('desktop');
              }}
            >
              <Monitor size={14} aria-hidden="true" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'live' && viewport === 'mobile'}
              className={`liveprev__btn${mode === 'live' && viewport === 'mobile' ? ' is-active' : ''}`}
              onClick={() => {
                setMode('live');
                setViewport('mobile');
              }}
            >
              <Smartphone size={14} aria-hidden="true" />
              <span>Mobile</span>
            </button>
            {fallbackImage && (
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'static'}
                className={`liveprev__btn${mode === 'static' ? ' is-active' : ''}`}
                onClick={() => setMode('static')}
              >
                <ImageIcon size={14} aria-hidden="true" />
                <span>Screenshot</span>
              </button>
            )}
          </div>

          <button
            type="button"
            className="liveprev__iconbtn"
            onClick={handleRefresh}
            aria-label="Refresh live website preview"
            title="Refresh preview"
          >
            <RotateCw size={15} aria-hidden="true" />
          </button>
        </div>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--sm"
        >
          Open Live Website
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>

      <div className={`liveprev__stage liveprev__stage--${mode === 'static' ? 'desktop' : viewport}`}>
        <div className="browser liveprev__frame">
          <div className="browser__bar" aria-hidden="true">
            <span className="browser__dots">
              <i />
              <i />
              <i />
            </span>
            <span className="browser__url">{displayHost}</span>
            <span className="liveprev__badge">
              {mode === 'live' ? 'Live site' : 'Static screenshot'}
            </span>
          </div>

          <div className="browser__body liveprev__body">
            {mode === 'live' ? (
              <>
                {!loaded && (
                  <div className="liveprev__loading" aria-live="polite">
                    <span>Loading {displayHost}...</span>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tlink"
                    >
                      Open in new tab
                    </a>
                  </div>
                )}
                <iframe
                  key={reloadKey}
                  src={url}
                  title={`${title} live website (${displayHost})`}
                  className="liveprev__iframe"
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                  referrerPolicy="strict-origin-when-cross-origin"
                  onLoad={() => setLoaded(true)}
                />
              </>
            ) : (
              fallbackImage && (
                <div className="liveprev__static">
                  <Image
                    src={fallbackImage}
                    alt={fallbackAlt ?? `${title} homepage screenshot`}
                    width={1920}
                    height={1080}
                    sizes="(max-width: 760px) 94vw, 1140px"
                  />
                  <div className="liveprev__static-cap">
                    <span>Static homepage screenshot of {displayHost} (not a live interactive frame).</span>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="tlink">
                      Open live website <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      <p className="liveprev__note">
        {note ??
          `Embedded live from ${displayHost}. If your browser, extension, or network restricts embedded frames, use Open Live Website above to browse directly.`}
      </p>
    </div>
  );
}
