import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PROJECTS, SERVICES, SITE, getService } from '@/src/content/site';
import { buildRouteMetadata } from '@/lib/metadata';
import { Arrow, Breadcrumbs, Btn } from '@/components/ui';
import { CoverArt } from '@/components/CoverArt';
import { ContactSection } from '@/components/ContactSection';
import { JsonLd } from '@/components/JsonLd';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return buildRouteMetadata('/404');
  return buildRouteMetadata(`/services/${s.slug}`);
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const others = SERVICES.filter((x) => x.slug !== slug);
  const related = PROJECTS.filter((p) => p.service === slug);
  const routePath = `/services/${s.slug}`;

  return (
    <article>
      <JsonLd routePath={routePath} />
      <header className="phero">
        <div className="wrap">
          <Breadcrumbs items={[['Home', '/'], ['Services', '/services'], [s.title]]} />
          <span className="label label--accent">Service {s.number}</span>
          <h1 className="h1">{s.seoTitle}</h1>
          <p className="lead">{s.line}</p>
          <p className="answer">{s.answer}</p>
          <p className="label" style={{ marginTop: 18 }}>
            Last updated {SITE.updatedLabel}
          </p>
          <div className="phero__ctas">
            <Btn href="#contact">Discuss your project</Btn>
            <Btn href={SITE.whatsappHref} external variant="outline">
              WhatsApp us
            </Btn>
          </div>
        </div>
      </header>

      <div className="wrap">
        <div className="detail" style={{ borderTop: '1px solid var(--line)' }}>
          <aside className="facts">
            <div>
              <span className="label">Includes</span>
              <span>{s.capabilities.join(', ')}</span>
            </div>
            <div>
              <span className="label">Technology</span>
              <span>{s.stack.join(', ')}</span>
            </div>
            <div>
              <span className="label">Location</span>
              <span>Based in {SITE.city}, Uttar Pradesh, serving clients across India</span>
            </div>
          </aside>
          <div>
            <h2>What we do</h2>
            <p className="lead">{s.description}</p>
            <h2>What you get</h2>
            <ul className="blist">
              {s.deliverables.map((d, i) => (
                <li key={d}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {d}
                </li>
              ))}
            </ul>
            {related.length > 0 && (
              <>
                <h2>Related work</h2>
                <div className="related">
                  {related.map((p) => (
                    <Link key={p.slug} href={`/work/${p.slug}`} className="card">
                      {p.platform === 'web' && p.screenshot && p.liveUrl ? (
                        <div className="card__media card__media--shot">
                          <Image
                            className="liveshot"
                            src={p.screenshot}
                            alt={`Live screenshot of ${p.name}`}
                            width={1440}
                            height={900}
                            sizes="(max-width: 760px) 94vw, 420px"
                            loading="lazy"
                          />
                        </div>
                      ) : (
                        <div className="card__media">
                          <CoverArt project={p} />
                        </div>
                      )}
                      <div className="card__meta">
                        <h3 className="card__title">{p.name}</h3>
                        <span className="label">{p.platform === 'android' ? 'Android app' : p.type}</span>
                      </div>
                      <p>{p.summary}</p>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        <section className="svc-faq" aria-labelledby="svc-faq-title">
          <h2 className="h2" id="svc-faq-title">
            {s.title} questions
          </h2>
          <div>
            {s.faqs.map((f) => (
              <div className="svc-faq__item" key={f.question}>
                <h3>{f.question}</h3>
                <p className="muted">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <div style={{ marginBottom: 'clamp(48px,6vw,80px)' }}>
          <h2 className="label" style={{ marginBottom: 12 }}>
            Other services
          </h2>
          <div className="more-links">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`}>
                {o.title}
                <Arrow size={16} />
              </Link>
            ))}
          </div>
        </div>
      </div>
      <ContactSection />
    </article>
  );
}
