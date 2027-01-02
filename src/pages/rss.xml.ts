import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';

import { filterPublishedWriting } from '@lib/content';
import { SITE } from '@lib/site';

export async function GET(context: APIContext) {
  const entries = await getCollection('blog');
  const published = filterPublishedWriting(entries);

  return rss({
    title: `Tulisan · ${SITE.name}`,
    description:
      'Tulisan Wahyu Kurnia Prambudi tentang desain sistem, kerja tim engineering, dan eksperimen otomasi dengan AI.',
    site: context.site ?? SITE.url,
    items: published.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.publishedAt ?? new Date(),
      link: `/blog/${entry.id}/`,
    })),
    customData: '<language>id-id</language>',
  });
}
