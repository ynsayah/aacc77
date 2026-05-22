import type { MetadataRoute } from 'next';
import { psychologues, departements, grandesVilles } from '@/data/psychologues';

const BASE = 'https://www.aacc77.fr';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE}/test-psychotechnique`, lastModified: now, changeFrequency: 'monthly', priority: 0.95 },
    { url: `${BASE}/tarifs`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/entrainement`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/psychologues`, lastModified: now, changeFrequency: 'daily', priority: 0.95 },
    { url: `${BASE}/departements`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/demarches`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/demarches/suspension`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/demarches/annulation`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/demarches/invalidation`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/demarches/visite-medicale`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/a-propos`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/faq`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE}/devenir-partenaire`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/mentions-legales`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE}/cgv`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE}/charte-rgpd`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
  ];

  const psyRoutes: MetadataRoute.Sitemap = psychologues.map((p) => ({
    url: `${BASE}/psychologue/${p.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const depRoutes: MetadataRoute.Sitemap = departements.map((d) => ({
    url: `${BASE}/departements/${d.code}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const villeRoutes: MetadataRoute.Sitemap = grandesVilles.map((v) => ({
    url: `${BASE}/villes/${v.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.88,
  }));

  return [...staticRoutes, ...depRoutes, ...villeRoutes, ...psyRoutes];
}
