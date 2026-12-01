import type { Metadata } from 'next';
import { SITE } from '@/src/content/site';
import { getRouteMeta } from '@/src/seo';

export function buildRouteMetadata(routePath: string): Metadata {
  const meta = getRouteMeta(routePath);

  return {
    title: meta.title,
    description: meta.description,
    robots: meta.noindex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          'max-image-preview': 'large',
          'max-snippet': -1,
          'max-video-preview': -1,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
    ...(meta.noindex ? {} : { alternates: { canonical: meta.canonical } }),
    openGraph: {
      type: meta.ogType,
      siteName: SITE.name,
      locale: SITE.locale,
      title: meta.title,
      description: meta.description,
      url: meta.canonical,
      images: [
        {
          url: meta.ogImage,
          width: 1200,
          height: 630,
          alt: SITE.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: [
        {
          url: meta.ogImage,
          alt: meta.title,
        },
      ],
    },
  };
}
