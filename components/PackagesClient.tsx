'use client';

import { useState } from 'react';
import { PACKAGE_COMPARISON, PACKAGES } from '@/src/content/site';
import { scrollToTarget } from '@/lib/scroll';
import { Arrow } from './ui';

export function PackagesClient() {
  const [kind, setKind] = useState<'website' | 'android'>('website');
  const tiers = PACKAGES[kind];
  const rows = PACKAGE_COMPARISON[kind];

  return (
    <>
      <div className="pkg-toolbar">
          <div className="tabs" role="tablist" aria-label="Package type">
            {(['website', 'android'] as const).map((k) => (
              <button
                key={k}
                type="button"
                role="tab"
                id={`pkg-tab-${k}`}
                aria-controls="pkg-panel"
                aria-selected={kind === k}
                onClick={() => setKind(k)}
              >
                {k === 'website' ? 'Websites' : 'Android apps'}
              </button>
            ))}
          </div>
          <p className="muted" style={{ fontSize: 15 }}>
            Need custom software, an ERP system or AI integration?{' '}
            <a
              className="tlink"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget('contact');
              }}
            >
              Request a custom scope
            </a>
            .
          </p>
        </div>

        <div id="pkg-panel" role="tabpanel" aria-labelledby={`pkg-tab-${kind}`}>
          <div className="pkg-detail-grid">
            {tiers.map((t) => (
              <article key={t.id} className="pkg-detail-card" data-rv="">
                <div className="pkg-detail-card__head">
                  <div>
                    <span className="label label--accent">{kind === 'website' ? 'Website' : 'Android app'} package</span>
                    <h2 className="h3" style={{ marginTop: 6 }}>
                      {t.name}: {t.tagline}
                    </h2>
                  </div>
                  <p className="pkg-detail-card__tech">{t.tech.join(' · ')}</p>
                </div>

                <p className="muted">{t.suitableFor}</p>

                <div className="pkg-detail-card__block">
                  <h3 className="label">Deliverables</h3>
                  <ul className="ticks">
                    {t.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>

                <div className="pkg-resp">
                  <div>
                    <h3 className="label">What you provide</h3>
                    <ul className="pkg-resp__list">
                      {t.clientProvides.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="label">What Spesio handles</h3>
                    <ul className="pkg-resp__list">
                      {t.spesioHandles.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pkg-notes">
                  <p>
                    <b>Third-party costs:</b> {t.thirdPartyNotes}
                  </p>
                  <p>
                    <b>Handover &amp; support:</b> {t.handoverSupport}
                  </p>
                </div>

                <div className="pkg-detail-card__foot">
                  <a
                    className="btn btn--sm"
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      window.dispatchEvent(new CustomEvent('spesio:package', { detail: { kind, name: t.name } }));
                      scrollToTarget('contact');
                    }}
                  >
                    Ask about {t.name}
                    <Arrow />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="pkg-cmp">
            <div className="sec-head" style={{ marginBottom: 20 }}>
              <span className="label label--accent">Comparison</span>
              <h2 className="h2">{kind === 'website' ? 'Website packages side by side' : 'Android app packages side by side'}</h2>
            </div>
            <div className="table-wrap">
              <table className="cmp-table">
                <thead>
                  <tr>
                    <th scope="col">Capability</th>
                    {tiers.map((t) => (
                      <th key={t.id} scope="col">
                        {t.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      {tiers.map((t) => (
                        <td key={t.id}>{row.values[t.id]}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
    </>
  );
}
