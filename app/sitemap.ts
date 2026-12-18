import { MetadataRoute } from 'next';
import { getAllDwellingSlugs } from '@/lib/seo/dwellings';
import { getCanonicalDimensionSlugs } from '@/lib/seo/dimensions';
import { getAllHowToPackSlugs } from '@/lib/seo/howToPack';
import { getCanonicalComparisonSlugs } from '@/lib/seo/comparisons';
import { KNOWN_FIT_SLUGS } from '@/lib/seo/fitSlugs';
import { getAllGuideSlugs } from '@/lib/seo/guides';
import { SITE_URL, absoluteUrl } from '@/lib/siteUrl';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date('2026-09-05T18:00:00Z'),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/guides`,
      lastModified: new Date('2026-12-18T00:00:00Z'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/how-we-calculate`,
      lastModified: new Date('2026-09-02T12:00:00Z'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date('2026-12-09T00:00:00Z'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date('2026-12-09T00:00:00Z'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date('2026-12-09T00:00:00Z'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date('2026-12-09T00:00:00Z'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // Cluster A & B: Dimension and Fleet Specs (priority 0.85)
  const dimensionPages: MetadataRoute.Sitemap = getCanonicalDimensionSlugs().map((slug, idx) => ({
    url: `${baseUrl}/dimensions/${slug}`,
    lastModified: new Date(Date.UTC(2026, 8, 1 + (idx % 4))),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  // Cluster C: Master How-To-Pack Guides (priority 0.85)
  const howToPackPages: MetadataRoute.Sitemap = getAllHowToPackSlugs().map((slug, idx) => ({
    url: `${baseUrl}/how-to-pack/${slug}`,
    lastModified: new Date(Date.UTC(2026, 8, 2 + idx)),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  // Cluster D: Decision-Stage Size & Fleet Comparisons (priority 0.85)
  const comparisonPages: MetadataRoute.Sitemap = getCanonicalComparisonSlugs().map((slug, idx) => ({
    url: `${baseUrl}/compare/${slug}`,
    lastModified: new Date(Date.UTC(2026, 8, 3 + idx)),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  // Dwelling guides: priority 0.8
  const dwellingPages: MetadataRoute.Sitemap = getAllDwellingSlugs().map((dwelling, idx) => ({
    url: `${baseUrl}/truck-size/${dwelling}`,
    lastModified: new Date(Date.UTC(2026, 8, 1 + (idx % 3))),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // Single item fit guides: priority 0.75
  const fitPages: MetadataRoute.Sitemap = KNOWN_FIT_SLUGS.map((slug, idx) => ({
    url: `${baseUrl}/will-it-fit/${slug}`,
    lastModified: new Date(Date.UTC(2026, 7, 20 + (idx % 10))),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  // Editorial Guides (priority 0.85)
  const guidePages: MetadataRoute.Sitemap = getAllGuideSlugs().map((slug) => ({
    url: `${baseUrl}/guides/${slug}`,
    lastModified: new Date('2026-12-18T00:00:00Z'),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [
    ...staticPages,
    ...guidePages,
    ...dimensionPages,
    ...howToPackPages,
    ...comparisonPages,
    ...dwellingPages,
    ...fitPages,
  ];
}
