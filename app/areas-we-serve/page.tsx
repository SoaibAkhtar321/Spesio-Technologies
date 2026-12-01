import type { Metadata } from 'next';
import Link from 'next/link';
import { AREAS, AREA_GROUPS, AREAS_PATH } from '@/src/content/guides';
import { SERVICES, SITE } from '@/src/content/site';
import { buildRouteMetadata } from '@/lib/metadata';
import { Arrow, Breadcrumbs } from '@/components/ui';
import { ContactSection } from '@/components/ContactSection';
import { JsonLd } from '@/components/JsonLd';

export const dynamic = 'force-static';
export const metadata: Metadata = buildRouteMetadata(AREAS_PATH);

export default function AreasPage() {
  return (
    <article>
      <JsonLd routePath={AREAS_PATH} />
      <header className="phero">
        <div className="wrap">
          <Breadcrumbs items={[['Home', '/'], ['Areas we serve']]} />
          <span className="label label--accent">Areas we serve</span>
          <h1 className="h1">{AREAS.title}</h1>
          <p className="answer">{AREAS.answer}</p>
          <p className="label" style={{ marginTop: 18 }}>
            Last updated {SITE.updatedLabel}
          </p>
        </div>
      </header>
      <div className="wrap">
        <div className="legal" style={{ maxWidth: 860 }}>
          <h2>How a project works when you are in another city</h2>
          <ol className="blist">
            {AREAS.steps.map((t, i) => (
              <li key={t}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {t}
              </li>
            ))}
          </ol>
          <h2>Cities we work with</h2>
          <p>
            We are based in {SITE.city} and work remotely. These are some of the cities our clients can be in. If yours is not listed, we can still work with you.
          </p>
          <div className="areas">
            {AREA_GROUPS.map((g) => (
              <div key={g.region}>
                <h3>{g.region}</h3>
                <p>{g.cities.join(', ')}</p>
              </div>
            ))}
          </div>
          <h2>Services available in every city</h2>
          <div className="more-links">
            {SERVICES.map((sv) => (
              <Link key={sv.slug} href={`/services/${sv.slug}`}>
                {sv.title}
                <Arrow size={16} />
              </Link>
            ))}
          </div>
        </div>
        <section className="svc-faq" aria-labelledby="areas-faq-title">
          <h2 className="h2" id="areas-faq-title">
            Working with clients in other cities
          </h2>
          <div>
            {AREAS.faqs.map((f) => (
              <div className="svc-faq__item" key={f.question}>
                <h3>{f.question}</h3>
                <p className="muted">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <ContactSection />
    </article>
  );
}
