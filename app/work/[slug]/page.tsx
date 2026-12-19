import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  BookOpen,
  CreditCard,
  ExternalLink,
  LayoutGrid,
  ShieldCheck,
  Users,
  Code2,
  Database,
  Cloud,
  HardDrive,
  Cpu,
  Layers,
  Globe,
  Check,
  AlertCircle,
  Lightbulb,
} from 'lucide-react';
import { PROJECTS, getProject, getService, type ProjectCapabilityGroup } from '@/src/content/site';
import { buildRouteMetadata } from '@/lib/metadata';
import { getWorkScreens } from '@/lib/work-screens';
import { Arrow, Breadcrumbs, Btn } from '@/components/ui';
import { CoverArt } from '@/components/CoverArt';
import { LiveShot, ProjectScreen } from '@/components/Mockups';
import { PhoneShot } from '@/components/MockupsClient';
import { LiveWebsitePreview } from '@/components/LiveWebsitePreview';
import { ContactSection } from '@/components/ContactSection';
import { JsonLd } from '@/components/JsonLd';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return buildRouteMetadata('/404');
  return buildRouteMetadata(`/work/${p.slug}`);
}

function CapabilityIcon({ icon }: { icon: ProjectCapabilityGroup['icon'] }) {
  switch (icon) {
    case 'grid':
      return <LayoutGrid size={20} aria-hidden="true" />;
    case 'book':
      return <BookOpen size={20} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck size={20} aria-hidden="true" />;
    case 'users':
      return <Users size={20} aria-hidden="true" />;
    case 'credit-card':
      return <CreditCard size={20} aria-hidden="true" />;
  }
}

function TechIcon({ name }: { name: string }) {
  const key = name.toLowerCase();
  if (key.includes('supabase') || key.includes('postgres')) return <Database size={18} aria-hidden="true" />;
  if (key.includes('r2')) return <HardDrive size={18} aria-hidden="true" />;
  if (key.includes('workers') || key.includes('cloudflare')) return <Cloud size={18} aria-hidden="true" />;
  if (key.includes('next')) return <Globe size={18} aria-hidden="true" />;
  if (key.includes('opennext')) return <Layers size={18} aria-hidden="true" />;
  if (key.includes('react')) return <Cpu size={18} aria-hidden="true" />;
  return <Code2 size={18} aria-hidden="true" />;
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = PROJECTS.findIndex((x) => x.slug === slug);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const service = getService(p.service)!;
  const androidScreens = p.platform === 'android' ? getWorkScreens(p.slug) : [];
  const routePath = `/work/${p.slug}`;
  const isFlagship = Boolean(p.capabilityGroups || p.enableLivePreview);

  return (
    <article>
      <JsonLd routePath={routePath} />
      <header className="phero">
        <div className="wrap">
          <Breadcrumbs items={[['Home', '/'], ['Work', '/#work'], [p.name]]} />
          <div className={p.emblem ? 'cs-hero-split' : undefined}>
            <div>
              <span className="label label--accent">
                {p.type}, {p.category}
              </span>
              <h1 className="h1">{p.heroTitle ?? p.name}</h1>
              <p className="lead">{p.heroLead ?? p.summary}</p>
              {(p.credit || p.tagline) && (
                <p className="cs-attribution">
                  {p.credit && <span>{p.credit}</span>}
                  {p.credit && p.tagline && <span aria-hidden="true">·</span>}
                  {p.tagline && <span className="cs-tagline">{p.tagline}</span>}
                </p>
              )}
              {p.playStoreUrl ? (
                <div className="phero__ctas">
                  <Btn href={p.playStoreUrl} external>
                    Get it on Google Play
                  </Btn>
                </div>
              ) : (
                p.liveUrl && (
                  <div className="phero__ctas">
                    <Btn href={p.liveUrl} external>
                      {isFlagship ? 'Visit Live Website' : 'Visit the live site'}
                    </Btn>
                    {p.enableLivePreview && (
                      <Btn href="#live-preview" variant="outline">
                        Live website preview
                      </Btn>
                    )}
                  </div>
                )
              )}
            </div>

            {p.emblem && (
              <div className="cs-emblem-card" style={{ background: p.hue[1] }}>
                <Image
                  src={p.emblem}
                  alt={`${p.name} brand emblem`}
                  width={280}
                  height={280}
                  sizes="(max-width: 760px) 160px, 240px"
                  priority
                />
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="wrap">
        {p.platform === 'web' && p.screenshot && p.liveUrl ? (
          p.thumbnailLabel ? (
            <figure className="cs-cover" data-rv="">
              <Image
                src={p.screenshot}
                alt={`${p.name} brand cover visual showcasing wholesale product categories`}
                width={1000}
                height={558}
                sizes="(max-width: 760px) 94vw, 1180px"
                priority
              />
              <figcaption className="cs-gallery__cap">
                Official {p.name} hero visual from {p.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
              </figcaption>
            </figure>
          ) : (
            <div className={`cs-gallery${p.secondaryScreenshot ? ' cs-gallery--dual' : ''}`} data-rv="">
              <figure className="cs-gallery__item">
                <LiveShot
                  src={p.screenshot}
                  url={p.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                  alt={`Homepage screenshot of the ${p.name} website`}
                />
                <figcaption className="cs-gallery__cap">Screen 01 · Homepage</figcaption>
              </figure>
              {p.secondaryScreenshot && (
                <figure className="cs-gallery__item">
                  <LiveShot
                    src={p.secondaryScreenshot.src}
                    url={p.secondaryScreenshot.url}
                    alt={p.secondaryScreenshot.alt}
                  />
                  <figcaption className="cs-gallery__cap">Screen 02 · {p.secondaryScreenshot.label}</figcaption>
                </figure>
              )}
            </div>
          )
        ) : p.platform === 'android' && androidScreens.length > 0 ? (
          <div className="cs-phone-gallery" data-rv="">
            {androidScreens.map((src, i) => {
              const screenLabel = p.screenLabels?.[i];
              return (
                <figure key={src} className="cs-gallery__item">
                  <PhoneShot
                    src={src}
                    alt={`${p.name} Android app screenshot: ${screenLabel ?? `Screen ${i + 1}`}`}
                    fallbackSlug={p.slug}
                  />
                  <figcaption className="cs-gallery__cap">
                    Screen {String(i + 1).padStart(2, '0')}
                    {screenLabel ? ` · ${screenLabel}` : ''}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        ) : p.platform === 'android' ? (
          <div className="cs-media cs-media--phone" data-rv="">
            <ProjectScreen slug={p.slug} />
          </div>
        ) : (
          <div className="cs-media" data-rv="">
            <CoverArt project={p} />
          </div>
        )}

        {p.highlights && p.highlights.length > 0 && (
          <div className="cs-highlights" data-rv="" aria-label={`${p.name} core features`}>
            {p.highlights.map((item, i) => (
              <div key={item.title} className="cs-highlight">
                <span className="label label--accent">{String(i + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        )}

        <div className="detail">
          <aside className="facts">
            <div>
              <span className="label">Category</span>
              <span>{p.category}</span>
            </div>
            <div>
              <span className="label">Platform</span>
              <span>{p.type}</span>
            </div>
            <div>
              <span className="label">Technology</span>
              <span>{p.stack.join(', ')}</span>
            </div>
            {p.credit && (
              <div>
                <span className="label">Agency</span>
                <span>{p.credit}</span>
              </div>
            )}
            {p.liveUrl && (
              <div>
                <span className="label">Live website</span>
                <a
                  className="tlink"
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ justifySelf: 'start' }}
                >
                  {p.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            )}
            <div>
              <span className="label">Service</span>
              <Link className="tlink" href={`/services/${service.slug}`} style={{ justifySelf: 'start' }}>
                {service.title}
              </Link>
            </div>
          </aside>
          <div>
            <h2>Overview</h2>
            <p className="lead">{p.overview}</p>
            {!p.challenges && (
              <>
                <h2>The challenge</h2>
                <p className="lead">{p.challenge}</p>
              </>
            )}
            {!p.capabilityGroups && (
              <>
                <h2>What we built</h2>
                <ul className="blist">
                  {p.capabilities.map((c, i) => (
                    <li key={c} data-rv="" style={{ '--d': `${i * 40}ms` } as CSSProperties}>
                      <span>{String(i + 1).padStart(2, '0')}</span>
                      {c}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>

        {p.capabilityGroups && p.capabilityGroups.length > 0 && (
          <section className="cs-section" aria-labelledby="cs-caps-title">
            <div className="sec-head" style={{ marginBottom: 28 }}>
              <span className="label label--accent">Platform capabilities</span>
              <h2 className="h2" id="cs-caps-title">
                Structured for wholesale discovery &amp; management
              </h2>
            </div>
            <div className="cs-cap-grid">
              {p.capabilityGroups.map((group) => (
                <div key={group.title} className="cs-cap-card" data-rv="">
                  <div className="cs-cap-card__head">
                    <span className="cs-cap-card__icon">
                      <CapabilityIcon icon={group.icon} />
                    </span>
                    <h3>{group.title}</h3>
                  </div>
                  <ul className="cs-cap-card__list">
                    {group.items.map((item) => (
                      <li key={item}>
                        <Check size={14} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {isFlagship && (
          <section className="cs-section" aria-labelledby="cs-stack-title">
            <div className="sec-head" style={{ marginBottom: 28 }}>
              <span className="label label--accent">Technology stack</span>
              <h2 className="h2" id="cs-stack-title">
                Modern edge-deployed marketplace architecture
              </h2>
            </div>
            <div className="cs-stack-grid">
              {p.stack.map((tech) => (
                <div key={tech} className="cs-stack-card" data-rv="">
                  <span className="cs-stack-card__icon">
                    <TechIcon name={tech} />
                  </span>
                  <span>{tech}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {p.challenges && p.solutions && (
          <section className="cs-section" aria-labelledby="cs-cs-title">
            <div className="sec-head" style={{ marginBottom: 28 }}>
              <span className="label label--accent">Engineering narrative</span>
              <h2 className="h2" id="cs-cs-title">
                Challenges and solutions
              </h2>
            </div>
            <div className="cs-cs-grid">
              <div className="cs-cs-card" data-rv="">
                <div className="cs-cs-card__head">
                  <span className="cs-cs-card__icon cs-cs-card__icon--challenge">
                    <AlertCircle size={18} aria-hidden="true" />
                  </span>
                  <h3>Challenges</h3>
                </div>
                <ul className="cs-cs-list">
                  {p.challenges.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="cs-cs-card" data-rv="">
                <div className="cs-cs-card__head">
                  <span className="cs-cs-card__icon cs-cs-card__icon--solution">
                    <Lightbulb size={18} aria-hidden="true" />
                  </span>
                  <h3>Solutions</h3>
                </div>
                <ul className="cs-cs-list">
                  {p.solutions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {p.enableLivePreview && p.liveUrl && (
          <section className="cs-section" id="live-preview" aria-labelledby="cs-live-title">
            <div className="sec-head" style={{ marginBottom: 24 }}>
              <span className="label label--accent">Live website preview</span>
              <h2 className="h2" id="cs-live-title">
                Explore {p.name} live
              </h2>
              <p className="lead">
                Switch between desktop and mobile viewports to inspect the deployed marketplace directly, or open it in a dedicated tab.
              </p>
            </div>
            <LiveWebsitePreview
              url={p.liveUrl}
              title={p.name}
              fallbackImage={p.screenshot}
              fallbackAlt={`${p.name} homepage screenshot`}
              note={p.livePreviewNote}
            />
          </section>
        )}

        {p.finalCta && (
          <section className="cs-final-cta" aria-labelledby="cs-final-cta-title" data-rv="">
            <span className="label label--accent">{p.tagline ?? 'Spesio Technologies'}</span>
            <h2 className="h2" id="cs-final-cta-title">
              {p.finalCta.heading}
            </h2>
            <p className="lead">{p.finalCta.body}</p>
            <div className="cs-final-cta__btns">
              <Btn href="/contact">Start Your Project</Btn>
              <Btn href="/#work" variant="outline">
                Explore More Projects
              </Btn>
              {p.liveUrl && (
                <Btn href={p.liveUrl} external variant="outline">
                  Visit {p.name}
                </Btn>
              )}
            </div>
          </section>
        )}

        <div className="more-links" style={{ marginBottom: 'clamp(48px,6vw,80px)' }}>
          <Link href={`/work/${next.slug}`}>
            <span>
              <span className="label" style={{ display: 'block' }}>
                Next project
              </span>
              {next.name}
            </span>
            <Arrow size={16} />
          </Link>
        </div>
      </div>
      <ContactSection />
    </article>
  );
}
