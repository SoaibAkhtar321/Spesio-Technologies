'use client';

import { useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, ExternalLink, Layers, Smartphone } from 'lucide-react';
import { getWorkScreens } from '@/lib/work-screens';
import { LiveShot, ProjectScreen } from './Mockups';
import { PhoneShot, PhoneTrio } from './MockupsClient';
import type { ModalTarget } from './DetailModal';

const DetailModal = dynamic(() => import('./DetailModal').then((m) => m.DetailModal), {
  ssr: false,
});

export interface HomeServiceCard {
  slug: string;
  number: string;
  title: string;
  shortLine: string;
  image: string;
  imageAlt: string;
}

export interface HomeProjectCard {
  slug: string;
  number: string;
  name: string;
  category: string;
  type: string;
  platform: 'web' | 'android';
  summary: string;
  stack: string[];
  credit?: string;
  screenshot?: string;
  liveUrl?: string;
  playStoreUrl?: string;
  thumbnailLabel?: string;
  hasSecondaryScreenshot: boolean;
  screenLabels?: string[];
}

export interface HomePackageCard {
  id: string;
  name: string;
  tagline: string;
  highlights: string[];
}

export interface HomeProcessCard {
  number: string;
  duration: string;
  title: string;
  line: string;
}

interface HomeInteractiveProps {
  services: HomeServiceCard[];
  projects: HomeProjectCard[];
  packages: Record<'website' | 'android', HomePackageCard[]>;
  processSteps: HomeProcessCard[];
  servicesAside: ReactNode;
  workHeader: ReactNode;
  packagesHeader: ReactNode;
  packagesNote: ReactNode;
  processHeader: ReactNode;
}

export function HomeInteractive({
  services,
  projects,
  packages,
  processSteps,
  servicesAside,
  workHeader,
  packagesHeader,
  packagesNote,
  processHeader,
}: HomeInteractiveProps) {
  const [modal, setModal] = useState<ModalTarget>(null);
  const [kind, setKind] = useState<'website' | 'android'>('website');

  return (
    <>
      <section className="section" id="services" aria-labelledby="services-title">
        <div className="wrap split">
          {servicesAside}

          <div className="svc-grid">
            {services.map((s) => (
              <button
                key={s.slug}
                type="button"
                className="svc-card"
                onClick={() => setModal({ type: 'service', slug: s.slug })}
                aria-label={`View details for ${s.title}`}
                data-rv=""
              >
                <div className="svc-card__media">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    width={800}
                    height={600}
                    sizes="(max-width: 639px) 48vw, (max-width: 1039px) 46vw, 360px"
                    loading="lazy"
                  />
                  <span className="svc-card__num">{s.number}</span>
                </div>
                <div className="svc-card__body">
                  <h3 className="svc-card__title">{s.title}</h3>
                  <p className="svc-card__line">{s.shortLine}</p>
                  <span className="svc-card__cue">
                    View details
                    <ChevronRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section work" id="work" aria-labelledby="work-title">
        <div className="wrap">
          {workHeader}

          <div className="work-compact-grid">
            {projects.map((p) => {
              const androidScreens = p.platform === 'android' ? getWorkScreens(p.slug) : [];
              const liveHref = p.liveUrl ?? p.playStoreUrl;
              const liveLabel = p.liveUrl ? 'Visit Live Website' : 'Google Play';
              const stackLine = p.stack.slice(0, 6).join(' · ');
              return (
                <article
                  key={p.slug}
                  className={`work-tap work-tap--${p.slug}`}
                  data-rv=""
                >
                  <button
                    type="button"
                    className="work-tap__hit"
                    onClick={() => setModal({ type: 'project', slug: p.slug })}
                    aria-label={`Open ${p.name} project details and previews`}
                  >
                    <div className="work-tap__media">
                      {p.platform === 'web' && p.screenshot && p.liveUrl ? (
                        <LiveShot
                          src={p.screenshot}
                          url={p.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                          alt={p.thumbnailLabel ?? `Preview of ${p.name}`}
                        />
                      ) : androidScreens.length >= 3 ? (
                        <div className="work-tap__android work-tap__trio">
                          <PhoneTrio
                            screens={androidScreens}
                            name={p.name}
                            labels={p.screenLabels}
                            fallbackSlug={p.slug}
                          />
                        </div>
                      ) : androidScreens.length > 0 ? (
                        <div className="work-tap__android work-tap__phoneshot">
                          <PhoneShot
                            src={androidScreens[0]}
                            alt={`Screenshot of the ${p.name} Android app`}
                            fallbackSlug={p.slug}
                          />
                        </div>
                      ) : (
                        <div className="work-tap__android">
                          <ProjectScreen slug={p.slug} />
                        </div>
                      )}
                      {p.platform === 'android' ? (
                        <span className="work-tap__screens">
                          <Smartphone size={12} aria-hidden="true" />
                          {p.type}
                        </span>
                      ) : (
                        p.hasSecondaryScreenshot && (
                          <span className="work-tap__screens">
                            <Layers size={12} aria-hidden="true" />
                            2 screens
                          </span>
                        )
                      )}
                    </div>

                    <div className="work-tap__body">
                      <p className="work-tap__meta">
                        <span>{p.number}</span>
                        <span aria-hidden="true">·</span>
                        <span>{p.category}</span>
                      </p>
                      <h3 className="work-tap__title">{p.name}</h3>
                      <p className="work-tap__summary">{p.summary}</p>
                      <p className="work-tap__stack">{stackLine}</p>
                      <p className="work-tap__agency">Spesio Technologies</p>
                    </div>

                    <span className="work-tap__mobile-chevron" aria-hidden="true">
                      <ChevronRight size={18} />
                    </span>
                  </button>

                  <div className="work-tap__actions">
                    <Link href={`/work/${p.slug}`} className="work-tap__link">
                      View Case Study
                      <ChevronRight size={14} aria-hidden="true" />
                    </Link>
                    {liveHref && (
                      <a
                        href={liveHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-tap__link work-tap__link--ext"
                      >
                        {liveLabel}
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" id="packages" aria-labelledby="packages-title">
        <div className="wrap">
          {packagesHeader}

          <div className="tabs" role="tablist" aria-label="Package type">
            {(['website', 'android'] as const).map((k) => (
              <button
                key={k}
                type="button"
                role="tab"
                id={`tab-${k}`}
                aria-controls="tier-panel"
                aria-selected={kind === k}
                onClick={() => setKind(k)}
              >
                {k === 'website' ? 'Websites' : 'Android apps'}
              </button>
            ))}
          </div>

          <div className="tiers-compact" role="tabpanel" id="tier-panel" aria-labelledby={`tab-${kind}`}>
            {packages[kind].map((t, idx) => (
              <button
                key={t.id}
                type="button"
                className="tier-card"
                onClick={() => setModal({ type: 'package', id: t.id, kind })}
                aria-label={`View ${t.name} ${kind === 'website' ? 'website' : 'Android app'} package details`}
              >
                <div className="tier-card__head">
                  <span className="tier-card__idx">0{idx + 1}</span>
                  <h3 className="tier-card__name">{t.name}</h3>
                </div>
                <p className="tier-card__tagline">{t.tagline}</p>
                <ul className="tier-card__highlights">
                  {t.highlights.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <span className="tier-card__cue">
                  Deliverables <ChevronRight size={15} aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>

          {packagesNote}
        </div>
      </section>

      <section className="section" id="process" aria-labelledby="process-title">
        <div className="wrap">
          {processHeader}

          <div className="proc-grid">
            {processSteps.map((s) => (
              <button
                key={s.number}
                type="button"
                className="proc-card"
                onClick={() => setModal({ type: 'process', number: s.number })}
                aria-label={`View details for ${s.duration}: ${s.title}`}
                data-rv=""
              >
                <div className="proc-card__head">
                  <span className="tstep__dot">{s.number}</span>
                  <span className="label">{s.duration}</span>
                </div>
                <h3 className="h3">{s.title}</h3>
                <p className="proc-card__line muted">{s.line}</p>
                <span className="proc-card__cue">
                  What happens here <ChevronRight size={15} aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {modal && <DetailModal modal={modal} onClose={() => setModal(null)} />}
    </>
  );
}
