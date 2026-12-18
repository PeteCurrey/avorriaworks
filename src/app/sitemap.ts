import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { WORK } from '@/lib/work';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/platform',
    '/ai',
    '/websites',
    '/pricing',
    '/sectors/facilities-management',
    '/sectors/service-and-trades',
    '/work',
    '/about',
    '/demo',
    '/privacy',
    '/terms',
  ];
  const now = new Date();
  return [
    ...routes.map((r) => ({ url: `${SITE.url}${r}`, lastModified: now })),
    ...WORK.map((w) => ({ url: `${SITE.url}/work/${w.slug}`, lastModified: now })),
  ];
}
