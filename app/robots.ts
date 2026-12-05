import { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/siteUrl';

export default function robots(): MetadataRoute.Robots {
  const aiBots = [
    'GPTBot',
    'PerplexityBot',
    'ClaudeBot',
    'Google-Extended',
    'Amazonbot',
    'Applebot-Extended',
  ];

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
      ...aiBots.map((bot) => ({
        userAgent: bot,
        allow: '/',
        disallow: ['/api/'],
      })),
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
