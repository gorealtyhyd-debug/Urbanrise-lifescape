import type {MetadataRoute} from 'next';
import {SITE} from '@/lib/site';

export const dynamic = 'force-static';

const INTERNAL_FILES = [
  '/index-urbanriserajendranagarvillas.html',
  '/robots-urbanriserajendranagarvillas.txt',
  '/sitemap-urbanriserajendranagarvillas.xml',
  '/llms-urbanriserajendranagarvillas.txt',
];

/** /robots.txt: allow all search engines and AI search crawlers to index the site */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {userAgent: '*', allow: '/', disallow: INTERNAL_FILES},
      {
        userAgent: [
          'Googlebot',
          'Bingbot',
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'PerplexityBot',
          'ClaudeBot',
          'anthropic-ai',
          'Google-Extended',
          'Applebot-Extended',
        ],
        allow: '/',
        disallow: INTERNAL_FILES,
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
