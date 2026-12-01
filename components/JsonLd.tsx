import { getRouteMeta } from '@/src/seo';

export function JsonLd({ routePath }: { routePath: string }) {
  const { jsonLd } = getRouteMeta(routePath);
  if (!jsonLd.length) return null;

  return (
    <>
      {jsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />
      ))}
    </>
  );
}
