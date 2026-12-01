import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LEGAL, SITE, getLegal } from '@/src/content/site';
import { buildRouteMetadata } from '@/lib/metadata';
import { Breadcrumbs } from '@/components/ui';
import { JsonLd } from '@/components/JsonLd';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return LEGAL.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const l = getLegal(slug);
  if (!l) return buildRouteMetadata('/404');
  return buildRouteMetadata(`/${l.slug}`);
}

export default async function LegalRoutePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const l = getLegal(slug);
  if (!l) notFound();

  const routePath = `/${l.slug}`;

  return (
    <article>
      <JsonLd routePath={routePath} />
      <header className="phero">
        <div className="wrap">
          <Breadcrumbs items={[['Home', '/'], [l.title]]} />
          <h1 className="h1">{l.title}</h1>
          <p className="lead">{l.description}</p>
          <p className="label" style={{ marginTop: 18 }}>
            Last updated {SITE.legalUpdated}
          </p>
        </div>
      </header>
      <div className="wrap">
        <div className="legal">
          {l.sections.map((sec) => (
            <section key={sec.heading}>
              <h2>{sec.heading}</h2>
              {sec.body.map((b) => (
                <p key={b}>{b}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
