import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PROJECTS, getProject, getService } from '@/src/content/site';
import { buildRouteMetadata } from '@/lib/metadata';
import { getWorkScreens } from '@/lib/work-screens';
import { Arrow, Breadcrumbs, Btn } from '@/components/ui';
import { CoverArt } from '@/components/CoverArt';
import { LiveShot, ProjectScreen } from '@/components/Mockups';
import { PhoneShot } from '@/components/MockupsClient';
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

  return (
    <article>
      <JsonLd routePath={routePath} />
      <header className="phero">
        <div className="wrap">
          <Breadcrumbs items={[['Home', '/'], ['Work', '/#work'], [p.name]]} />
          <span className="label label--accent">
            {p.type}, {p.category.toLowerCase()}
          </span>
          <h1 className="h1">{p.name}</h1>
          <p className="lead">{p.summary}</p>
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
                  Visit the live site
                </Btn>
              </div>
            )
          )}
        </div>
      </header>

      <div className="wrap">
        {p.platform === 'web' && p.screenshot && p.liveUrl ? (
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
              <span className="label">Industry</span>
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
                <span className="label">Credit</span>
                <span>{p.credit}</span>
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
            <h2>The challenge</h2>
            <p className="lead">{p.challenge}</p>
            <h2>What we built</h2>
            <ul className="blist">
              {p.capabilities.map((c, i) => (
                <li key={c} data-rv="" style={{ '--d': `${i * 40}ms` } as CSSProperties}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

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
