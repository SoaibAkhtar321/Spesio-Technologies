'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, ArrowRight, ExternalLink, Check, Layers } from 'lucide-react';
import { scrollToTarget } from '@/lib/scroll';
import { getWorkScreens } from '@/lib/work-screens';
import { LiveShot, ProjectScreen } from './Mockups';
import { PhoneShot } from './MockupsClient';
import {
  PACKAGES,
  PROCESS_STEPS,
  getProject,
  getService,
  type ProcessStepDetail,
  type Project,
  type Service,
  type Tier,
} from '@/src/content/site';

export type ModalTarget =
  | { type: 'service'; slug: string }
  | { type: 'project'; slug: string }
  | { type: 'package'; id: string; kind: 'website' | 'android' }
  | { type: 'process'; number: string }
  | null;

type ResolvedModal =
  | { type: 'service'; service: Service }
  | { type: 'project'; project: Project }
  | { type: 'package'; tier: Tier; kind: 'website' | 'android' }
  | { type: 'process'; step: ProcessStepDetail };

function resolveModal(target: Exclude<ModalTarget, null>): ResolvedModal | null {
  switch (target.type) {
    case 'service': {
      const service = getService(target.slug);
      return service ? { type: 'service', service } : null;
    }
    case 'project': {
      const project = getProject(target.slug);
      return project ? { type: 'project', project } : null;
    }
    case 'package': {
      const tier = PACKAGES[target.kind].find((t) => t.id === target.id);
      return tier ? { type: 'package', tier, kind: target.kind } : null;
    }
    case 'process': {
      const step = PROCESS_STEPS.find((s) => s.number === target.number);
      return step ? { type: 'process', step } : null;
    }
  }
}

function getModalKey(target: Exclude<ModalTarget, null>): string {
  switch (target.type) {
    case 'service':
      return `service-${target.slug}`;
    case 'project':
      return `project-${target.slug}`;
    case 'package':
      return `package-${target.kind}-${target.id}`;
    case 'process':
      return `process-${target.number}`;
  }
}

function DetailModalSheet({
  modal,
  onClose,
}: {
  modal: ResolvedModal;
  onClose: () => void;
}) {
  const [shotTab, setShotTab] = useState<'primary' | 'secondary'>('primary');
  const [androidShotIdx, setAndroidShotIdx] = useState(0);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const titleId = 'spesio-detail-modal-title';

  const handleContactAction = (packageDetail?: { kind: 'website' | 'android'; name: string }) => {
    if (packageDetail) {
      window.dispatchEvent(new CustomEvent('spesio:package', { detail: packageDetail }));
    }
    onClose();
    requestAnimationFrame(() => scrollToTarget('contact'));
  };

  return (
    <div
      className="dmodal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`dmodal-sheet${modal.type === 'project' ? ' dmodal-sheet--wide' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="dmodal-handle" aria-hidden="true" />
        <div className="dmodal-head">
          <div className="dmodal-head__meta">
            {modal.type === 'service' && (
              <span className="label label--accent">Service {modal.service.number}</span>
            )}
            {modal.type === 'project' && (
              <span className="label label--accent">
                {modal.project.number} · {modal.project.type} · {modal.project.category}
              </span>
            )}
            {modal.type === 'package' && (
              <span className="label label--accent">
                {modal.kind === 'website' ? 'Website package' : 'Android app package'} · {modal.tier.name}
              </span>
            )}
            {modal.type === 'process' && (
              <span className="label label--accent">{modal.step.duration}</span>
            )}
            <h2 id={titleId} className="dmodal-title">
              {modal.type === 'service' && modal.service.title}
              {modal.type === 'project' && modal.project.name}
              {modal.type === 'package' && `${modal.tier.name}: ${modal.tier.tagline}`}
              {modal.type === 'process' && modal.step.title}
            </h2>
          </div>
          <button
            type="button"
            className="dmodal-close"
            onClick={onClose}
            aria-label="Close details"
          >
            <X size={20} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="dmodal-body">
          {modal.type === 'service' && (
            <div className="dmodal-stack">
              <div className="dmodal-media">
                <Image
                  src={modal.service.image}
                  alt={modal.service.imageAlt}
                  width={1200}
                  height={900}
                  sizes="(max-width: 760px) 94vw, 680px"
                  loading="eager"
                />
              </div>
              <p className="dmodal-lead">{modal.service.description}</p>

              <div className="dmodal-cols">
                <div>
                  <h3 className="label">Core capabilities</h3>
                  <ul className="dmodal-list">
                    {modal.service.capabilities.map((c) => (
                      <li key={c}>
                        <Check size={15} aria-hidden="true" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="label">Key deliverables</h3>
                  <ul className="dmodal-list">
                    {modal.service.deliverables.slice(0, 4).map((d) => (
                      <li key={d}>
                        <Check size={15} aria-hidden="true" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="dmodal-tech">
                <span className="label">Technology stack</span>
                <p>{modal.service.stack.join(' · ')}</p>
              </div>
            </div>
          )}

          {modal.type === 'project' && (() => {
            const androidScreens = modal.project.platform === 'android' ? getWorkScreens(modal.project.slug) : [];
            const activeAndroidShot = androidScreens[androidShotIdx] ?? androidScreens[0];
            return (
              <div className="dmodal-stack">
                {modal.project.platform === 'web' && modal.project.screenshot && modal.project.liveUrl ? (
                  <div className="dmodal-gallery">
                    {modal.project.secondaryScreenshot && (
                      <div className="dmodal-shot-bar" role="tablist" aria-label="Project live screens">
                        <button
                          type="button"
                          role="tab"
                          aria-selected={shotTab === 'primary'}
                          onClick={() => setShotTab('primary')}
                        >
                          <Layers size={14} aria-hidden="true" />
                          Screen 01 · Homepage
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={shotTab === 'secondary'}
                          onClick={() => setShotTab('secondary')}
                        >
                          <Layers size={14} aria-hidden="true" />
                          Screen 02 · {modal.project.secondaryScreenshot.label}
                        </button>
                      </div>
                    )}

                    <div className="dmodal-shot-main">
                      {shotTab === 'secondary' && modal.project.secondaryScreenshot ? (
                        <LiveShot
                          src={modal.project.secondaryScreenshot.src}
                          url={modal.project.secondaryScreenshot.url}
                          alt={modal.project.secondaryScreenshot.alt}
                        />
                      ) : (
                        <LiveShot
                          src={modal.project.screenshot}
                          url={modal.project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                          alt={modal.project.thumbnailLabel ?? `Live homepage screenshot of ${modal.project.name}`}
                        />
                      )}
                    </div>
                    {modal.project.enableLivePreview && (
                      <p className="muted" style={{ fontSize: 13 }}>
                        Open the full case study below to explore the interactive live website preview of {modal.project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}.
                      </p>
                    )}

                    {modal.project.secondaryScreenshot && (
                      <div className="dmodal-thumbs" aria-label="All captured screens">
                        <button
                          type="button"
                          className={`dmodal-thumb${shotTab === 'primary' ? ' is-active' : ''}`}
                          onClick={() => setShotTab('primary')}
                        >
                          <Image
                            src={modal.project.screenshot}
                            alt={`${modal.project.name} homepage preview`}
                            width={320}
                            height={200}
                            sizes="180px"
                          />
                          <span>Homepage</span>
                        </button>
                        <button
                          type="button"
                          className={`dmodal-thumb${shotTab === 'secondary' ? ' is-active' : ''}`}
                          onClick={() => setShotTab('secondary')}
                        >
                          <Image
                            src={modal.project.secondaryScreenshot.src}
                            alt={modal.project.secondaryScreenshot.alt}
                            width={320}
                            height={200}
                            sizes="180px"
                          />
                          <span>{modal.project.secondaryScreenshot.label}</span>
                        </button>
                      </div>
                    )}
                  </div>
                ) : androidScreens.length > 0 && activeAndroidShot ? (
                  <div className="dmodal-gallery dmodal-gallery--android">
                    <div className="dmodal-android-stage">
                      <div className="dmodal-mockup dmodal-mockup--phone">
                        <PhoneShot
                          src={activeAndroidShot}
                          alt={`${modal.project.name} Android app screen: ${modal.project.screenLabels?.[androidShotIdx] ?? `Screen ${androidShotIdx + 1}`}`}
                          fallbackSlug={modal.project.slug}
                        />
                      </div>
                      {androidScreens.length > 1 && (
                        <div className="dmodal-android-rail">
                          <span className="label">App screens ({androidScreens.length})</span>
                          <div className="dmodal-phone-thumbs" role="tablist" aria-label="All app screens">
                            {androidScreens.map((src, i) => {
                              const label = modal.project.screenLabels?.[i] ?? `Screen ${i + 1}`;
                              return (
                                <button
                                  key={src}
                                  type="button"
                                  role="tab"
                                  aria-selected={androidShotIdx === i}
                                  className={`dmodal-phone-thumb${androidShotIdx === i ? ' is-active' : ''}`}
                                  onClick={() => setAndroidShotIdx(i)}
                                >
                                  <Image
                                    src={src}
                                    alt={`${modal.project.name} preview: ${label}`}
                                    width={140}
                                    height={298}
                                    sizes="70px"
                                  />
                                  <span>
                                    <strong>{String(i + 1).padStart(2, '0')}</strong>
                                    {label}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="dmodal-mockup">
                    <ProjectScreen slug={modal.project.slug} />
                  </div>
                )}

                {modal.project.highlights && modal.project.highlights.length > 0 && (
                  <div className="dmodal-highlights" aria-label="Key app features">
                    {modal.project.highlights.map((item) => (
                      <div key={item.title} className="dmodal-highlight">
                        <strong>{item.title}</strong>
                        <p>{item.detail}</p>
                      </div>
                    ))}
                  </div>
                )}

                <p className="dmodal-lead">{modal.project.overview}</p>

                <div className="dmodal-note">
                  <h3 className="label">The challenge solved</h3>
                  <p>{modal.project.challenge}</p>
                </div>

                <div className="dmodal-cols">
                  <div>
                    <h3 className="label">What we built</h3>
                    <ul className="dmodal-list">
                      {modal.project.capabilities.map((c) => (
                        <li key={c}>
                          <Check size={15} aria-hidden="true" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="label">Technology</h3>
                    <p className="dmodal-mono">{modal.project.stack.join(' · ')}</p>
                    {modal.project.credit && (
                      <p className="muted" style={{ marginTop: 12, fontSize: 13.5 }}>
                        {modal.project.credit}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}

          {modal.type === 'package' && (
            <div className="dmodal-stack">
              <p className="dmodal-lead">{modal.tier.suitableFor}</p>

              <div>
                <h3 className="label">Included deliverables</h3>
                <ul className="dmodal-list">
                  {modal.tier.deliverables.map((d) => (
                    <li key={d}>
                      <Check size={15} aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="dmodal-cols">
                <div>
                  <h3 className="label">What Spesio handles</h3>
                  <ul className="dmodal-list">
                    {modal.tier.spesioHandles.map((s) => (
                      <li key={s}>
                        <Check size={15} aria-hidden="true" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="label">What you provide</h3>
                  <ul className="dmodal-list">
                    {modal.tier.clientProvides.map((c) => (
                      <li key={c}>
                        <Check size={15} aria-hidden="true" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="dmodal-note">
                <p>
                  <strong>Handover &amp; support:</strong> {modal.tier.handoverSupport}
                </p>
                <p>
                  <strong>Third-party costs:</strong> {modal.tier.thirdPartyNotes}
                </p>
              </div>
            </div>
          )}

          {modal.type === 'process' && (
            <div className="dmodal-stack">
              <p className="dmodal-lead">{modal.step.summary}</p>
              <div className="dmodal-cols">
                <div>
                  <h3 className="label">What Spesio handles</h3>
                  <ul className="dmodal-list">
                    {modal.step.spesioHandles.map((item) => (
                      <li key={item}>
                        <Check size={15} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="label">What you provide</h3>
                  <ul className="dmodal-list">
                    {modal.step.clientProvides.map((item) => (
                      <li key={item}>
                        <Check size={15} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="dmodal-note dmodal-note--accent">
                <span className="label label--accent">Stage outcome</span>
                <p>{modal.step.outcome}</p>
              </div>
            </div>
          )}
        </div>

        <div className="dmodal-foot">
          {modal.type === 'service' && (
            <>
              <button
                type="button"
                className="btn"
                onClick={() => handleContactAction()}
              >
                Start a Project
                <ArrowRight size={15} aria-hidden="true" />
              </button>
              <Link
                href={`/services/${modal.service.slug}`}
                className="btn btn--outline"
                onClick={onClose}
              >
                Full service guide
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </>
          )}

          {modal.type === 'project' && (
            <>
              <Link
                href={`/work/${modal.project.slug}`}
                className="btn"
                onClick={onClose}
              >
                Full case study
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              {modal.project.playStoreUrl ? (
                <a
                  href={modal.project.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline"
                >
                  Get it on Google Play
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              ) : (
                modal.project.liveUrl && (
                  <a
                    href={modal.project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline"
                  >
                    Visit live site
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                )
              )}
            </>
          )}

          {modal.type === 'package' && (
            <>
              <button
                type="button"
                className="btn"
                onClick={() => handleContactAction({ kind: modal.kind, name: modal.tier.name })}
              >
                Ask about {modal.tier.name}
                <ArrowRight size={15} aria-hidden="true" />
              </button>
              <Link href="/packages" className="btn btn--outline" onClick={onClose}>
                Compare all packages
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </>
          )}

          {modal.type === 'process' && (
            <>
              <button type="button" className="btn" onClick={() => handleContactAction()}>
                Start a Project
                <ArrowRight size={15} aria-hidden="true" />
              </button>
              <Link href="/process" className="btn btn--outline" onClick={onClose}>
                Full process guide
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function DetailModal({
  modal,
  onClose,
}: {
  modal: ModalTarget;
  onClose: () => void;
}) {
  if (!modal) return null;
  const resolved = resolveModal(modal);
  if (!resolved) return null;
  return <DetailModalSheet key={getModalKey(modal)} modal={resolved} onClose={onClose} />;
}
