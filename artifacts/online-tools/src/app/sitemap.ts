import type { MetadataRoute } from 'next';
import { TOOLS } from '@/data/tools';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://toolkit.app';

  const toolPages = TOOLS.map((tool) => ({
    url: `${base}/tools/${tool.slug}/`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [
    { url: base, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    ...toolPages,
  ];
}
