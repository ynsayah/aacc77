import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/', '/_next/'] },
    ],
    sitemap: 'https://www.aacc77.fr/sitemap.xml',
    host: 'https://www.aacc77.fr',
  };
}
