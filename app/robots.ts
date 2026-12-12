import type {MetadataRoute} from 'next';
import {SITE} from '@/lib/site';

export const dynamic = 'force-static';

/** /robots.txt: every search engine may read the whole site */
export default function robots(): MetadataRoute.Robots {
  return {rules: {userAgent: '*', allow: '/'}, sitemap: `${SITE.url}/sitemap.xml`};
}
