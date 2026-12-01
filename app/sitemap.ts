import type { MetadataRoute } from 'next';
import { AREAS_PATH } from '@/src/content/guides';
import { SITE, routes } from '@/src/content/site';
import { getRouteMeta } from '@/src/seo';

export const dynamic = 'force-static';

function priorityFor(route: string): number {
  if (route === '/') return 1.0;
  if (route === '/services' || route.startsWith('/services/')) return 0.9;
  if (route === '/packages' || route === '/process' || route.startsWith('/work') || route === AREAS_PATH) return 0.8;
  if (route === '/about' || route === '/contact') return 0.7;
  return 0.3;
}

export default function sitemap(): MetadataRoute.Sitemap {
  return routes().map((route) => ({
    url: `${SITE.url}${route === '/' ? '/' : route}`,
    lastModified: SITE.updated,
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: priorityFor(route),
    images: [getRouteMeta(route).ogImage],
  }));
}
