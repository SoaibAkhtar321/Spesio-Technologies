import type { Metadata } from 'next';
import Link from 'next/link';
import { ABOUT, PRINCIPLES, SITE, isPlaceholder } from '@/src/content/site';
import { buildRouteMetadata } from '@/lib/metadata';
import { Arrow, Breadcrumbs } from '@/components/ui';
import { ContactSection } from '@/components/ContactSection';
import { JsonLd } from '@/components/JsonLd';

export const dynamic = 'force-static';
export const metadata: Metadata = buildRouteMetadata('/about');

export default function AboutPage() {
  const L = SITE.legal;
  return (
    <article>
      <JsonLd routePath="/about" />
      <header className="phero">
        <div className="wrap">
          <Breadcrumbs items={[['Home', '/'], ['About']]} />
          <span className="label label--accent">About us</span>
          <h1 className="h1">{ABOUT.title}</h1>
          <p className="lead">{ABOUT.intro}</p>
          <p className="label" style={{ marginTop: 18 }}>
            Last updated {SITE.updatedLabel}
          </p>
        </div>
      </header>
      <div className="wrap">
        <div className="about-grid">
          <div>
            <h2>Our story</h2>
            {ABOUT.story.map((p) => (
              <p className="lead" key={p}>
                {p}
              </p>
            ))}
            <h2>How our team works</h2>
            <p className="lead">{ABOUT.team}</p>
            <h2>What we stand for</h2>
            <ul className="blist">
              {PRINCIPLES.map((p, i) => (
                <li key={p.title}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <b>{p.title}.</b> {p.line}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <aside className="info-card" aria-label="Company details">
            <div>
              <span className="label">Founder</span>
              <span>
                {SITE.founder.name}, {SITE.founder.role}
              </span>
            </div>
            <div>
              <span className="label">Founded</span>
              <span>{SITE.foundingYear}</span>
            </div>
            <div>
              <span className="label">Business type</span>
              <span>{L.entity}</span>
            </div>
            {!isPlaceholder(L.udyam) && (
              <div>
                <span className="label">Udyam registration</span>
                <span>{L.udyam}</span>
              </div>
            )}
            <div>
              <span className="label">Based in</span>
              <span>Based in {SITE.city}, {SITE.region}. Serving businesses across Delhi NCR and all over India remotely.</span>
            </div>
            <div>
              <span className="label">Contact</span>
              <a className="tlink" href={`mailto:${SITE.email}`} style={{ justifySelf: 'start' }}>
                {SITE.email}
              </a>
            </div>
          </aside>
        </div>
        <div className="more-links" style={{ marginBottom: 'clamp(48px,6vw,80px)' }}>
          <Link href="/services">
            Services <Arrow size={16} />
          </Link>
          <Link href="/packages">
            Packages <Arrow size={16} />
          </Link>
          <Link href="/process">
            How we work <Arrow size={16} />
          </Link>
          <Link href="/areas-we-serve">
            Areas we serve <Arrow size={16} />
          </Link>
          <Link href="/#work">
            Selected work <Arrow size={16} />
          </Link>
        </div>
      </div>
      <ContactSection />
    </article>
  );
}
