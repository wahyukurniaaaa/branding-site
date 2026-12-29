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
      'Insights engineering, desain sistem enterprise, dan catatan AI & Automation Lab oleh Wahyu Kurnia Prambudi.',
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
