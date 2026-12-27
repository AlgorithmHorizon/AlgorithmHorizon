import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/content/site';

export const dynamic = 'force-static';

const bots = ['*', 'Googlebot', 'Bingbot', 'DuckDuckBot', 'YandexBot', 'Baiduspider', 'Applebot', 'GPTBot', 'ChatGPT-User', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended', 'CCBot'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: bots.map((userAgent) => ({ userAgent, allow: '/' })),
    sitemap: absoluteUrl('/sitemap.xml'),
    host: absoluteUrl('/'),
  };
}
