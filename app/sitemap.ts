import type {MetadataRoute} from 'next';
import {GALLERY, SITE} from '@/lib/site';

export const dynamic = 'force-static';

/** /sitemap.xml, dated at each build, with the gallery pictures listed for Google Images */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE.url}/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
      images: GALLERY.map(([name]) => `${SITE.url}/images/${name}.webp`),
    },
  ];
}
